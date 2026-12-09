/*
 * Category Intelligence: análisis, arquitectura, estrategia SEO, contenidos, auditoría, versiones, exportación y rendimiento de una categoría.
 * Funciones puras y deterministas, sin DOM ni red: navegador (window.FichasCI) y Node.
 * Regla de la casa: nada se inventa. Cada dato lleva su fuente; lo que no se consultó se marca «Sin datos disponibles».
 */
(function (root) {
'use strict';
const Cat = (typeof module !== 'undefined' && module.exports) ? require('./categorias.js') : root.FichasCategorias;

const fold = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const clean = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uniq = a => [...new Set(a.filter(Boolean))];
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const list = a => a.length < 2 ? a.join('') : a.length === 2 ? `${a[0]} y ${a[1]}` : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`;
const words = s => clean(String(s || '').replace(/<[^>]*>/g, ' ')).split(' ').filter(Boolean).length;
const slug = s => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SIN_DATOS = 'Sin datos disponibles';
const LIM = { metaTitle: 65, metaDescription: 155 };

/* ---------- Conocimiento de referencia (del encargo; NO verificado contra la tienda en vivo) ---------- */
/* Cada fila: marca, principio(s) y en qué caso de prueba se mencionó. Es una base de investigación, no una garantía de disponibilidad. */
const REF = Object.freeze({
  A: [['Mounjaro', 'tirzepatida'], ['Wegovy', 'semaglutida'], ['Ozempic', 'semaglutida'], ['Rybelsus', 'semaglutida'], ['Saxenda', 'liraglutida'], ['Genotropin', 'somatropina'], ['Omnitrope', 'somatropina'], ['Humatrope', 'somatropina'], ['Saizen', 'somatropina'], ['Evista', 'raloxifeno'], ['Apthon', 'cinacalcet'], ['Fabrazyme', 'agalsidasa beta'], ['Replagal', 'agalsidasa alfa'], ['Baqsimi', 'glucagón']],
  B: [['Wegovy', 'semaglutida'], ['Sil Norboral', 'glibenclamida, metformina'], ['Pre Dial', 'metformina'], ['Novotiral', 'levotiroxina, liotironina'], ['NovoRapid', 'insulina aspártica'], ['Novolin R', 'insulina humana'], ['Humalog', 'insulina lispro'], ['Meticorten', 'prednisona'], ['Meticortelone', 'prednisolona'], ['Insogen Plus NF', ''], ['Glucoven', 'glibenclamida'], ['Glucovance', 'metformina, glibenclamida']]
});

/* Familias de principios activos para proponer subcategorías. Son reglas editables de agrupación, no indicaciones terapéuticas. */
const GRUPOS = Object.freeze([
  { id: 'incretinas', nombre: 'Tratamientos con incretinas', re: /semaglutida|tirzepatida|liraglutida|dulaglutida|exenatida/, desc: 'Medicamentos cuyo principio activo es un agonista del receptor de incretinas.', kw: 'medicamentos con semaglutida' },
  { id: 'insulinas', nombre: 'Insulinas', re: /insulina/, desc: 'Insulinas de distintos tipos y marcas comerciales.', kw: 'insulinas' },
  { id: 'orales', nombre: 'Antidiabéticos orales', re: /metformina|glibenclamida|glimepirida|sitagliptina|linagliptina|empagliflozina|dapagliflozina|pioglitazona/, desc: 'Medicamentos de administración oral con principios activos para el manejo de la glucosa.', kw: 'antidiabéticos orales' },
  { id: 'crecimiento', nombre: 'Hormona de crecimiento', re: /somatropina/, desc: 'Presentaciones de somatropina de distintas marcas.', kw: 'somatropina' },
  { id: 'tiroides', nombre: 'Medicamentos para tiroides', re: /levotiroxina|liotironina|tiamazol|metimazol/, desc: 'Medicamentos con hormonas tiroideas o antitiroideos.', kw: 'medicamentos para tiroides' },
  { id: 'corticoides', nombre: 'Corticoides', re: /prednisona|prednisolona|dexametasona|hidrocortisona|metilprednisolona/, desc: 'Medicamentos con corticoesteroides.', kw: 'corticoides' },
  { id: 'oseo', nombre: 'Metabolismo óseo y mineral', re: /raloxifeno|cinacalcet|alendronato|calcitriol|denosumab|zoledronico/, desc: 'Medicamentos relacionados con el metabolismo óseo y mineral.', kw: 'metabolismo óseo y mineral' },
  { id: 'raras', nombre: 'Enfermedades metabólicas poco frecuentes', re: /agalsidasa|imiglucerasa|laronidasa|idursulfasa|alglucosidasa/, desc: 'Terapias de reemplazo enzimático de alta especialidad.', kw: 'enfermedades metabólicas poco frecuentes' },
  { id: 'glucagon', nombre: 'Glucagón', re: /glucagon/, desc: 'Presentaciones con glucagón.', kw: 'glucagón' }
]);

/* ---------- Modelo y persistencia ---------- */
const emptyCat = () => ({ arch: [], kws: [], brief: { principal: '', secundarias: [] }, products: [], exclude: [], extra: [], deliverables: {}, publish: { estado: 'pendiente', fecha: '' }, perf: [], links: {}, audit: null, notes: '' });
const empty = () => ({ v: 1, cats: {}, ref: [], extraCats: [] });
function normalize(x) {
  const out = empty();
  if (!x || typeof x !== 'object') return out;
  if (Array.isArray(x.ref)) out.ref = x.ref.filter(r => r && r.marca);
  if (Array.isArray(x.extraCats)) out.extraCats = x.extraCats.filter(c => c && c.id && c.nombre);
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  Object.entries(isObj(x.cats) ? x.cats : {}).forEach(([id, c]) => {
    if (!isObj(c)) return; const e = emptyCat(), r = { ...e, ...c };
    ['arch', 'kws', 'products', 'exclude', 'extra', 'perf'].forEach(k => { r[k] = Array.isArray(c[k]) ? c[k].filter(i => i && typeof i === 'object' || ((k === 'products' || k === 'exclude') && typeof i === 'string')) : []; });
    r.arch = r.arch.map(a => ({ productos: [], marcas: [], principios: [], kws: [], ...a }));
    r.deliverables = {}; Object.entries(isObj(c.deliverables) ? c.deliverables : {}).forEach(([k, d]) => { if (isObj(d) && Array.isArray(d.versions)) r.deliverables[k] = { ...d, versions: d.versions.filter(v => v && typeof v === 'object' && 'value' in v) }; });
    r.brief = { ...e.brief, ...(isObj(c.brief) ? c.brief : {}) }; if (!Array.isArray(r.brief.secundarias)) r.brief.secundarias = [];
    r.links = {}; Object.entries(isObj(c.links) ? c.links : {}).forEach(([u, l]) => { if (isObj(l) && ['p', 'c', 'i'].includes(l.t)) r.links[u] = { t: l.t, n: String(l.n || '').slice(0, 200) }; });
    r.publish = { ...e.publish, ...(isObj(c.publish) ? c.publish : {}) }; r.audit = isObj(c.audit) && Array.isArray(c.audit.criticos) && Array.isArray(c.audit.avisos) ? c.audit : null;
    out.cats[id] = r; });
  return out;
}
const get = (st, id) => st.cats[id] || (st.cats[id] = emptyCat());

/* ---------- ETAPA 1: ANALIZAR ---------- */
/* Une las fuentes: productos de la herramienta (lote), catálogo importado (CSV de la tienda) y la referencia del encargo. */
const refOf = it => clean(it.sku) || 'id:' + it.id;
const prodFrom = (it, fuente) => { const v = it.v || {}; return { ref: refOf(it), sku: clean(it.sku), nombre: clean(v.nombre || [v.marca, v.principio, v.concentracion].filter(Boolean).join(' ')), marca: clean(v.marca), principio: clean(v.principio), laboratorio: clean(v.laboratorio || v.fabricante), forma: clean(v.forma), presentacion: clean(v.contenido), concentracion: clean(v.concentracion), receta: v.receta || '', categoria: clean(v.categoria), fuente, disponibilidad: 'en la herramienta, sin confirmar en tienda', url: '' }; };
/* Un producto pertenece a la categoría si su campo categoría la nombra, si está en el catálogo CSV con esa categoría o si se asignó a mano. */
function matchesCat(p, cat) {
  const n = fold(cat.nombre); if (!n) return false;
  const c = fold(p.categoria);
  return !!c && (c === n || c.split(/[>\/|]/).map(s => s.trim()).includes(n));
}
function gatherProducts(cat, rec, items, csvRows) {
  const out = [], seen = new Set();
  const push = p => { const k = fold(p.sku || p.nombre || p.marca); if (!k || seen.has(k)) return; seen.add(k); out.push(p); };
  /* Lo asignado a mano (rec.products) siempre entra; lo quitado a mano (rec.exclude) no entra aunque coincida por nombre. */
  const ok = (p, ref) => (rec.products || []).includes(ref) || (matchesCat(p, cat) && !(rec.exclude || []).includes(ref));
  (items || []).forEach(it => { const p = prodFrom(it, 'lote'); if (ok(p, p.ref)) push(p); });
  (csvRows || []).forEach(p => { if (ok(p, p.sku || p.nombre)) push(p); });
  (rec.extra || []).forEach(p => push({ ...p }));
  return out;
}
/* Relaciones marca → principio activo, cada una con su fuente. Una marca con dos principios distintos se señala como conflicto. */
/* Asigna o quita un producto de la categoría sin tocar su ficha. */
function assign(rec, ref, on) {
  rec.products = (rec.products || []).filter(x => x !== ref); rec.exclude = (rec.exclude || []).filter(x => x !== ref);
  (on ? rec.products : rec.exclude).push(ref); return rec;
}
function relations(products, ref) {
  const map = new Map();
  const add = (marca, principio, fuente) => {
    if (!clean(marca)) return;
    const k = fold(marca), e = map.get(k) || { marca: clean(marca), principios: new Map(), fuentes: new Set() };
    String(principio || '').split(/\s*[,;+\/]\s*|\s+y\s+/).map(clean).filter(Boolean).forEach(pr => e.principios.set(fold(pr), { principio: pr, fuente }));
    e.fuentes.add(fuente); map.set(k, e);
  };
  products.forEach(p => add(p.marca, p.principio, p.fuente));
  (ref || []).forEach(r => add(r.marca, r.principio, 'encargo'));
  return [...map.values()].map(e => {
    const prs = [...e.principios.values()], fu = [...e.fuentes];
    const byFuente = {}; prs.forEach(p => { (byFuente[p.fuente] = byFuente[p.fuente] || new Set()).add(fold(p.principio)); });
    const sets = Object.values(byFuente), conflicto = sets.length > 1 && sets.some(s => [...s].join('|') !== [...sets[0]].join('|'));
    return { marca: e.marca, principios: uniq(prs.map(p => p.principio)), fuentes: fu, verificado: fu.some(f => f !== 'encargo'), conflicto, sinPrincipio: !prs.length };
  }).sort((a, b) => a.marca.localeCompare(b.marca, 'es'));
}
/* Relevancia comercial: solo se llama «ventas reales» a lo que trae datos de ventas propios. */
function relevance(products) {
  const conVentas = products.filter(p => Number.isFinite(p.ventas));
  const ranked = conVentas.slice().sort((a, b) => b.ventas - a.ventas).map(p => ({ ...p, criterio: 'ventas reales' }));
  const porPrincipio = {}; products.forEach(p => { const k = fold(p.principio); if (k) porPrincipio[k] = (porPrincipio[k] || 0) + 1; });
  const destacados = products.filter(p => p.destacado).map(p => ({ sku: p.sku, nombre: p.nombre, criterio: 'destacado en el catálogo' }));
  const alt = products.filter(p => fold(p.principio) && porPrincipio[fold(p.principio)] > 1).map(p => ({ sku: p.sku, nombre: p.nombre || p.marca, criterio: 'relevante por principio activo con varias marcas' }));
  return { ventasReales: ranked, hayVentas: conVentas.length > 0, destacados, porPrincipioActivo: alt, nota: conVentas.length ? '' : 'Sin datos de ventas propios: no se puede decir cuáles son los más vendidos. La clasificación usa criterios alternativos, identificados como tales.' };
}
function analyze(cat, rec, ctx) {
  ctx = ctx || {};
  const products = gatherProducts(cat, rec, ctx.items, ctx.csv);
  const rel = relations(products, cat.demo ? ctx.ref : []);
  const marcas = uniq(products.map(p => p.marca)), principios = uniq(products.flatMap(p => String(p.principio || '').split(/\s*[,;+\/]\s*/).map(clean)));
  const dupes = []; const bySku = {}; products.forEach(p => { const k = fold(p.sku); if (k) (bySku[k] = bySku[k] || []).push(p); }); Object.values(bySku).forEach(a => { if (a.length > 1) dupes.push(a[0].sku); });
  const disp = { disponible: 0, enHerramienta: 0, noConfirmada: 0, descontinuado: 0 };
  products.forEach(p => { const d = fold(p.disponibilidad); if (/^disponible/.test(d)) disp.disponible++; else if (/descontinu/.test(d)) disp.descontinuado++; else if (/herramienta/.test(d)) disp.enHerramienta++; else disp.noConfirmada++; });
  const otras = (ctx.otherCats || []).filter(c => c.id !== cat.id);
  const compartidos = [];
  otras.forEach(o => { const ps = gatherProducts(o, ((ctx.state || empty()).cats[o.id]) || emptyCat(), ctx.items, ctx.csv); products.forEach(p => { if (ps.some(q => fold(q.sku || q.marca) === fold(p.sku || p.marca))) compartidos.push({ producto: p.nombre || p.marca, con: o.nombre }); }); });
  const problemas = [];
  if (!products.length) problemas.push({ nivel: 'critico', msg: 'No se encontraron productos para esta categoría. Importa el catálogo de la tienda o asigna productos.' });
  if (dupes.length) problemas.push({ nivel: 'critico', msg: `SKU repetidos: ${dupes.join(', ')}.` });
  rel.filter(r => r.conflicto).forEach(r => problemas.push({ nivel: 'posible', msg: `«${r.marca}» aparece con principios distintos según la fuente.` }));
  products.filter(p => !p.marca).forEach(p => problemas.push({ nivel: 'posible', msg: `Producto sin marca: ${p.nombre || p.sku}.` }));
  if (compartidos.length) problemas.push({ nivel: 'posible', msg: `Productos compartidos con otra categoría: ${uniq(compartidos.map(c => `${c.producto} (${c.con})`)).join(', ')}.` });
  return { products, marcas, principios, relaciones: rel, relevancia: relevance(products), disponibilidad: disp, compartidos, problemas };
}

/* ---------- ETAPA 2: ARQUITECTURA ---------- */
const grupoDe = p => { const t = fold(p.principio); return GRUPOS.find(g => g.re.test(t)) || null; };
const newId = (pre, n) => pre + '-' + slug(n);
function proposeArchitecture(cat, analysis, existing) {
  const buckets = new Map(), sinAsignar = [];
  analysis.products.forEach(p => {
    const g = grupoDe(p);
    if (!g) { sinAsignar.push(p); return; }
    (buckets.get(g.id) || buckets.set(g.id, { g, ps: [] }).get(g.id)).ps.push(p);
  });
  const prev = new Map((existing || []).map(s => [s.id, s]));
  const subs = [...buckets.values()].map(({ g, ps }) => {
    const id = newId('sub', g.nombre), old = prev.get(id);
    const marcas = uniq(ps.map(p => p.marca)), prin = uniq(ps.map(p => p.principio));
    const s = { id, nombre: g.nombre, desc: g.desc, objetivo: `Reunir en un solo lugar los productos con ${list(prin.slice(0, 3)) || 'este grupo de principios activos'} para quien ya sabe qué busca.`,
      intencion: marcas.length > 1 ? 'comercial + por principio activo' : 'comercial por marca', kw: g.kw, kws: uniq([...marcas.map(m => m.toLowerCase()), ...prin]).slice(0, 8),
      productos: ps.map(p => p.sku || p.nombre || p.marca), marcas, principios: prin, padre: cat.nombre, url: '', estado: 'propuesta',
      razon: `${ps.length} producto${ps.length === 1 ? '' : 's'} comparten el grupo «${g.nombre}» por su principio activo (${list(prin.slice(0, 4))}).` };
    return old && old.estado !== 'propuesta' ? { ...s, ...old, productos: s.productos, marcas, principios: prin, razon: s.razon } : s;
  });
  (existing || []).forEach(s => { if (!subs.some(x => x.id === s.id) && (s.estado === 'existente' || s.estado === 'aceptada' || s.manual)) subs.push(s); });
  const sinProductos = subs.filter(s => !s.productos.length).map(s => s.nombre);
  const redundantes = [];
  for (let i = 0; i < subs.length; i++) for (let j = i + 1; j < subs.length; j++) { const a = subs[i], b = subs[j]; if (a.productos.length && a.productos.every(x => b.productos.includes(x)) && b.productos.every(x => a.productos.includes(x))) redundantes.push([a.nombre, b.nombre]); }
  const compiten = [];
  for (let i = 0; i < subs.length; i++) for (let j = i + 1; j < subs.length; j++) { const a = subs[i], b = subs[j], com = a.principios.filter(x => b.principios.map(fold).includes(fold(x))); if (com.length) compiten.push({ a: a.nombre, b: b.nombre, por: com }); }
  const nuevas = [];
  if (sinAsignar.length >= 2) nuevas.push({ nombre: 'Otros de ' + cat.nombre, razon: `${sinAsignar.length} productos no encajan en ningún grupo conocido; revisa si merecen una subcategoría propia.`, productos: sinAsignar.map(p => p.sku || p.nombre) });
  return { subs, sinAsignar, sinProductos, redundantes, compiten, nuevas, consolidar: redundantes.map(r => `Podrían consolidarse: ${r[0]} y ${r[1]}`) };
}
function setSubEstado(rec, id, estado, edits) {
  const s = rec.arch.find(x => x.id === id); if (!s) return false;
  if (['propuesta', 'aceptada', 'rechazada', 'existente', 'pendiente de creación'].includes(estado)) s.estado = estado;
  if (edits) ['nombre', 'desc', 'objetivo', 'intencion', 'kw', 'url'].forEach(k => { if (k in edits) s[k] = edits[k]; });
  return true;
}
/* Palabras clave que la persona escribe en el editor de la categoría: van primero y se marcan como suyas (sin volumen). */
const FUENTE_PROPIA = 'ingresada por ti';
function syncKws(rec, cat, lista) {
  const own = uniq((lista || []).map(clean).filter(Boolean)), antes = JSON.stringify(rec.kws.filter(k => k.fuente === FUENTE_PROPIA).map(k => k.term));
  if (JSON.stringify(own) === antes) return false;
  rec.kws = [...own.map(term => ({ term, fuente: FUENTE_PROPIA, volumen: null, impresiones: null, clics: null, ctr: null, posicion: null, tendencia: null, fecha: '', intencion: classifyIntent(term, { nombre: cat.nombre }), categoria: cat.nombre, confianza: 'alta' })), ...rec.kws.filter(k => k.fuente !== FUENTE_PROPIA)];
  return true;
}
/* Qué datos de rendimiento hay cargados, para mostrarlo donde se cargan. */
function perfSummary(rec) {
  const rows = rec.perf || [], fechas = rows.map(r => r.date).filter(Boolean).sort();
  return { filas: rows.length, desde: fechas[0] || '', hasta: fechas[fechas.length - 1] || '', consultas: new Set(rows.filter(r => r.query && r.query !== OTRAS).map(r => fold(r.query))).size, paginas: new Set(rows.filter(r => r.page).map(r => cleanUrl(r.page))).size };
}
/* Subcategorías que la persona escribe a mano, con su URL. Nada se propone ni se deduce. */
const URL_OK = /^(https?:\/\/|\/)\S+$/;
function addSub(rec, cat, nombre, url) {
  nombre = clean(nombre); url = clean(url);
  if (!nombre) return { error: 'Escribe el nombre de la subcategoría.' };
  if (url && !URL_OK.test(url)) return { error: 'La URL debe empezar con https:// o con /.' };
  const id = newId('sub', nombre);
  if (rec.arch.some(x => x.id === id)) return { error: 'Ya hay una subcategoría con ese nombre.' };
  const sub = { id, nombre, desc: '', objetivo: '', intencion: '', kw: nombre.toLowerCase(), kws: [], productos: [], marcas: [], principios: [], padre: cat.nombre, url, estado: 'existente', manual: true, razon: 'Agregada a mano.' };
  rec.arch.push(sub); return { sub };
}
/* Las subcategorías se escriben en el editor de la categoría (nombre | URL, una por línea); aquí solo se reflejan. */
function syncSubs(rec, cat, lista) {
  const antes = JSON.stringify(rec.arch.map(x => [x.id, x.nombre, x.url])), prev = new Map(rec.arch.map(x => [x.id, x])), vistos = new Set();
  rec.arch = (lista || []).filter(x => x && clean(x.nombre)).map(x => {
    const nombre = clean(x.nombre), url = clean(x.url), id = newId('sub', nombre), old = prev.get(id);
    return old ? { ...old, nombre, url } : { id, nombre, desc: '', objetivo: '', intencion: '', kw: nombre.toLowerCase(), kws: [], productos: [], marcas: [], principios: [], padre: cat.nombre, url, estado: 'existente', manual: true, razon: 'Del campo Subcategorías de la categoría.' };
  }).filter(x => !vistos.has(x.id) && vistos.add(x.id));
  return JSON.stringify(rec.arch.map(x => [x.id, x.nombre, x.url])) !== antes;
}
function removeSub(rec, id) { const n = rec.arch.length; rec.arch = rec.arch.filter(x => x.id !== id); return rec.arch.length < n; }
/* URL sugerida solo si hay una verificada: la que la persona escribió. Nunca se construye una. */
const verifiedUrl = s => (s && /^(https?:\/\/|\/)\S+$/.test(s.url || '') ? s.url : '');
function tree(cat, rec) {
  return { nombre: cat.nombre, padre: cat.padre || '', hijos: rec.arch.map(s => ({ nombre: s.nombre, estado: s.estado, n: s.productos.length })) };
}

/* ---------- ETAPA 3: ESTRATEGIA SEO ---------- */
const INTENT = [
  ['informativa', /\b(que es|para que sirve|como|cuanto|diferencia|cuando|por que|efectos|dosis)\b/],
  ['comercial', /\b(comprar|precio|costo|farmacia|en linea|venta|oferta|envio|mexico)\b/]
];
function classifyIntent(term, ctx) {
  const t = fold(term);
  if ((ctx.marcas || []).some(m => t.includes(fold(m)))) return 'marca';
  if ((ctx.principios || []).some(m => t.includes(fold(m)))) return 'principio activo';
  const hit = INTENT.find(([, re]) => re.test(t)); if (hit) return hit[0];
  if (fold(ctx.nombre) && t.includes(fold(ctx.nombre))) return 'especialidad';
  return 'necesidad';
}
const kwRow = (term, fuente, ctx, extra) => ({ term: clean(term), fuente, volumen: null, impresiones: null, clics: null, ctr: null, posicion: null, tendencia: null, fecha: '', intencion: classifyIntent(term, ctx), categoria: ctx.nombre, confianza: 'baja', ...(extra || {}) });
/* Candidatas por reglas: son ideas a validar, sin volumen ni posición. Nunca se presentan como investigadas. */
function candidateKeywords(cat, analysis, arch) {
  const ctx = { marcas: analysis.marcas, principios: analysis.principios, nombre: cat.nombre };
  const t = [cat.nombre, `medicamentos de ${cat.nombre}`.toLowerCase()];
  analysis.marcas.forEach(m => t.push(m));
  analysis.principios.forEach(p => { t.push(p); t.push(`medicamentos con ${p}`); });
  (arch || []).filter(s => s.estado !== 'rechazada').forEach(s => { t.push(s.kw); });
  analysis.marcas.slice(0, 6).forEach(m => t.push(`${m} precio`));
  analysis.principios.slice(0, 4).forEach(p => t.push(`para qué sirve ${p}`));
  return uniq(t.map(clean)).map(x => kwRow(x, 'reglas de la herramienta (sin consultar fuentes externas)', ctx));
}
function mergeKeywords(rec, rows) {
  rows.forEach(r => { const i = rec.kws.findIndex(k => fold(k.term) === fold(r.term)); if (i < 0) rec.kws.push(r); else if (r.fuente !== rec.kws[i].fuente && !/^reglas/.test(r.fuente)) rec.kws[i] = { ...rec.kws[i], ...r }; });
  return rec.kws;
}
/* Consultas reales con impresiones: las del archivo de rendimiento importado y las palabras clave que ya traen datos. */
function perfQueries(rec) {
  const m = new Map();
  (rec.perf || []).forEach(r => { if (!r.query || r.query === OTRAS) return; const k = fold(r.query), o = m.get(k) || { term: clean(r.query), impresiones: 0, clics: 0 }; o.impresiones += r.impressions || 0; o.clics += r.clicks || 0; m.set(k, o); });
  return [...m.values()];
}
/* La gente busca «forteo» o «ryzodeg», no «Forteo Colter» ni «Ryzodeg FlexTouch»: de una marca se acepta también la primera palabra. */
const primeraPalabra = n => { const f = fold(clean(n)), t = f.split(' ')[0]; return t.length >= 4 && t !== f ? [f, t] : [f]; };
function buildBrief(cat, rec, analysis) {
  const kws = rec.kws.length ? rec.kws : candidateKeywords(cat, analysis, rec.arch);
  const porTermino = new Map();
  [...kws.filter(k => Number.isFinite(k.impresiones) || Number.isFinite(k.volumen)).map(k => ({ term: k.term, impresiones: k.impresiones || k.volumen || 0, clics: k.clics || 0 })), ...perfQueries(rec)].forEach(k => { const key = fold(k.term), o = porTermino.get(key); if (!o || k.impresiones > o.impresiones) porTermino.set(key, k); });
  const real = [...porTermino.values()].sort((a, b) => b.impresiones - a.impresiones);
  const claves = uniq([fold(cat.nombre), ...(analysis.principios || []).map(x => fold(clean(x))), ...(analysis.marcas || []).flatMap(primeraPalabra), ...(analysis.products || []).flatMap(p => [...primeraPalabra(p.marca), ...String(p.principio || '').split(/\s*[,;+\/]\s*/).map(x => fold(clean(x)))])].filter(x => x.length > 3));
  const delTema = real.filter(k => claves.some(c => fold(k.term).includes(c)));
  const propias = rec.kws.filter(k => k.fuente === FUENTE_PROPIA).map(k => k.term);
  const principal = rec.brief.principal || propias[0] || (delTema[0] && delTema[0].term) || (real[0] && real[0].term) || clean(cat.nombre);
  const secundarias = (rec.brief.secundarias && rec.brief.secundarias.length ? rec.brief.secundarias : [...propias, ...kws.filter(k => k.fuente !== FUENTE_PROPIA).map(k => k.term)].filter((t, i, a) => fold(t) !== fold(principal) && a.findIndex(x => fold(x) === fold(t)) === i).slice(0, 8));
  const porIntencion = {}; kws.forEach(k => { (porIntencion[k.intencion] = porIntencion[k.intencion] || []).push(k.term); });
  return { principal, secundarias, porIntencion, datosReales: real.length, delTema: delTema.map(k => ({ term: k.term, impresiones: k.impresiones || 0 })), nota: real.length ? '' : `${SIN_DATOS}: la palabra principal sale del nombre de la categoría. Importa Search Console para sustituirla por datos reales.` };
}

/* ---------- ETAPA 4: CONTENIDOS (cada entregable se genera, valida y edita por separado) ---------- */
const DELIV = ['metaTitle', 'metaDescription', 'short', 'long', 'faq'];
const DELIV_LABEL = { metaTitle: 'Meta title', metaDescription: 'Meta description', short: 'Descripción corta', long: 'Descripción larga', faq: 'Preguntas frecuentes' };
/* Si otra categoría se llama igual (Endocrinología en Especialidades y en Medicamentos Generales), el texto se distingue con la categoría padre. */
const dupName = (cat, h) => !!cat.padre && (h || []).some(o => o.id !== cat.id && fold(o.nombre) === fold(cat.nombre));
function scopeOf(cat, rec, scope) { return scope && scope !== 'cat' ? rec.arch.find(s => s.id === scope) : null; }
function names(analysis, scopeSub) {
  const ps = scopeSub ? analysis.products.filter(p => scopeSub.productos.includes(p.sku || p.nombre || p.marca)) : analysis.products;
  return { ps, marcas: uniq(ps.map(p => p.marca)), principios: uniq(ps.flatMap(p => String(p.principio || '').split(/\s*[,;+\/]\s*/).map(clean))) };
}
/* Meta title: Categoría | Categoría padre | Tienda. Sin marcas, principios activos ni consultas. Si no hay padre, va el descriptor que la persona escribió (por ejemplo «Alta especialidad»). */
function genMetaTitle(cat, rec, analysis, brief, scope, tienda, h) {
  const sub = scopeOf(cat, rec, scope), nombre = clean(sub ? sub.nombre : cat.nombre), medio = clean(sub ? cat.nombre : (cat.padre || cat.descriptor)), t = clean(tienda);
  const arma = (...ps) => ps.filter(Boolean).join(' | ');
  /* Si otra categoría se llama igual, el padre es lo que las distingue: se conserva antes que la tienda. */
  const cands = dupName(cat, h) && !sub ? [arma(nombre, medio, t), arma(nombre, medio), arma(nombre, t), nombre] : [arma(nombre, medio, t), arma(nombre, t), arma(nombre, medio), nombre];
  return cands.find(c => c.length <= LIM.metaTitle) || nombre;
}
/* Marcas y principios activos ordenados por lo que la gente realmente busca (impresiones de las consultas que los mencionan). */
function porDemanda(nombres, delTema, marcas) {
  const esMarca = n => (marcas || []).includes(n);
  const dem = n => { const ks = esMarca(n) ? primeraPalabra(n) : [fold(clean(n))]; return (delTema || []).filter(k => ks.some(x => x && fold(k.term).includes(x))).reduce((a, k) => a + (k.impresiones || 0), 0); };
  const conDatos = nombres.map(n => ({ n, d: dem(n) })).filter(x => x.d > 0).sort((x, y) => y.d - x.d).map(x => x.n);
  return { lista: conDatos, conDatos: conDatos.length > 0 };
}
function genMetaDescription(cat, rec, analysis, brief, scope, tienda, h) {
  const sub = scopeOf(cat, rec, scope), n = names(analysis, sub), base = sub ? sub.nombre : cat.nombre + (dupName(cat, h) ? ` (${cat.padre})` : '');
  const padre = sub ? cat.nombre : (dupName(cat, h) ? '' : clean(cat.padre));
  const dm = porDemanda(uniq([...n.principios, ...n.marcas]), brief.delTema, n.marcas), cierre = 'Consulta presentaciones y disponibilidad en cada ficha.';
  /* La categoría va primero; lo más buscado (según Search Console) o, sin datos, las marcas la acompañan. */
  const pool = dm.conDatos ? [...dm.lista.filter(x => n.marcas.includes(x)), ...dm.lista.filter(x => !n.marcas.includes(x))] : (n.marcas.length ? n.marcas : n.principios);
  const arma = (conPadre, k) => {
    const cab = `${cap(base)}${conPadre && padre ? ' dentro de ' + padre : ''}${tienda ? ' en ' + tienda : ''}`, lista = pool.slice(0, k);
    return (lista.length ? `${cab}: ${list(lista)}.` : `${cab}.`) + ' ' + cierre;
  };
  for (const conPadre of [true, false]) for (let k = 4; k >= 1; k--) { const t = arma(conPadre, k); if (t.length <= LIM.metaDescription) return t; }
  return `${cap(base)}${tienda ? ' en ' + tienda : ''}. ${cierre}`.slice(0, LIM.metaDescription);
}
function genShort(cat, rec, analysis, brief, scope, tienda, h) {
  const sub = scopeOf(cat, rec, scope), n = names(analysis, sub), base = sub ? sub.nombre : cat.nombre + (dupName(cat, h) ? ` (${cat.padre})` : ''), tipo = Cat && Cat.TIPOS[cat.tipo] ? Cat.TIPOS[cat.tipo] : { nota: '' };
  /* Sin cantidades de productos ni de marcas: cambian y no ayudan a quien busca. Marcas y principios van por lo que más se consulta. */
  const dm = porDemanda(uniq([...n.principios, ...n.marcas]), brief.delTema, n.marcas), ord = (arr) => { const pr = dm.lista.filter(x => arr.includes(x)); return [...pr, ...arr.filter(x => !pr.includes(x))]; };
  const marcas = (dm.conDatos ? dm.lista.filter(x => n.marcas.includes(x)) : n.marcas).slice(0, 5), prin = (dm.conDatos ? dm.lista.filter(x => n.principios.includes(x)) : n.principios).slice(0, 4);
  const ps = [`${cap(base)} en ${tienda || 'la tienda'}: ${marcas.length ? `encuentra ${list(marcas.slice(0, 4))}` : 'encuentra los productos de esta categoría'}.`,
    prin.length ? `Busca por nombre comercial o por principio activo, como ${list(prin.slice(0, 4))}.` : 'Busca por nombre comercial o por principio activo.',
    'Cada ficha muestra sus presentaciones, su laboratorio y su disponibilidad.', tipo.nota].filter(Boolean);
  return ps.join(' ');
}
const linkOrText = (s, url) => url ? `<a href="${esc(url)}">${esc(s)}</a>` : esc(s);
/* Enlaces internos que salen SOLO de las páginas del archivo de rendimiento: productos de la categoría y categorías relacionadas, ordenados por clics. */
const pathSegs = p => fold(String(p || '')).replace(/^https?:\/\/[^/]+/, '').split(/[\/?#]/).map(slug).filter(Boolean);
const cleanUrl = u => String(u || '').split(/[?#]/)[0].replace(/\/+$/, '');
function internalLinks(cat, rec, ps, otras, opts) {
  opts = opts || {};
  const pages = {};
  (rec.perf || []).forEach(r => { if (!r.page || !/^(https?:\/\/|\/)\S+$/.test(r.page)) return; const u = cleanUrl(r.page), g = pages[u] || (pages[u] = { url: u, clicks: 0, impressions: 0 }); g.clicks += r.clicks || 0; g.impressions += r.impressions || 0; });
  const lista = Object.values(pages).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  const propia = slug(cat.nombre), claves = ps.map(p => ({ p, ks: uniq([slug(p.nombre), slug([p.marca, p.principio].filter(Boolean).join(' ')), slug(p.marca)]).filter(k => k.length >= 4) }));
  const catsOtras = (otras || []).filter(c => c.id !== cat.id && c.nombre);
  const productos = [], categorias = [], usados = new Set(), paginas = [], manual = rec.links || {};
  /* Asignaciones a mano: mandan sobre lo que se deduce de la URL. */
  lista.forEach(pg => {
    const l = manual[pg.url]; if (!l) return;
    usados.add(pg.url); paginas.push({ ...pg, estado: 'manual', t: l.t, n: l.n });
    if (l.t === 'p' && l.n && productos.length < (opts.maxProd || 6)) productos.push({ nombre: l.n, url: pg.url, clicks: pg.clicks });
    if (l.t === 'c' && l.n && categorias.length < (opts.maxCat || 4)) categorias.push({ nombre: l.n, url: pg.url, clicks: pg.clicks });
  });
  lista.forEach(pg => {
    const sg = pathSegs(pg.url), ult = sg[sg.length - 1] || '';
    if (!ult || usados.has(pg.url)) return;
    const esCat = catsOtras.find(c => (c.url ? cleanUrl(c.url) === pg.url : ult === slug(c.nombre) && (!c.padre || !catsOtras.some(o => o.id !== c.id && slug(o.nombre) === slug(c.nombre)) || sg.includes(slug(c.padre)))));
    if (esCat) { if (categorias.length < (opts.maxCat || 4)) { categorias.push({ nombre: esCat.nombre, url: pg.url, clicks: pg.clicks }); usados.add(pg.url); } return; }
    if (ult === propia) return;
    let mejor = null, len = 0; claves.forEach(({ p, ks }) => ks.forEach(k => { if (ult.includes(k) && k.length > len) { mejor = p; len = k.length; } }));
    if (mejor) { if (productos.length < (opts.maxProd || 6)) { productos.push({ nombre: clean(mejor.nombre) || clean(mejor.marca), url: pg.url, clicks: pg.clicks }); usados.add(pg.url); } return; }
    paginas.push({ ...pg, estado: 'sin' });
  });
  paginas.sort((a, b) => (a.estado === b.estado ? 0 : a.estado === 'sin' ? -1 : 1) || b.clicks - a.clicks || b.impressions - a.impressions);
  return { productos, categorias, paginas };
}
/* valor: 'p:Nombre' (producto), 'c:Nombre' (categoría), 'i' (ignorar) o '' (quitar la asignación). */
function setPageLink(rec, url, valor) {
  const u = cleanUrl(url); if (!u) return false;
  if (!rec.links || typeof rec.links !== 'object') rec.links = {};
  const v = String(valor || '');
  if (!v) { delete rec.links[u]; return true; }
  if (v === 'i') { rec.links[u] = { t: 'i', n: '' }; return true; }
  const t = v[0], n = clean(v.slice(2));
  if ((t === 'p' || t === 'c') && v[1] === ':' && n) { rec.links[u] = { t, n }; return true; }
  return false;
}
function genLong(cat, rec, analysis, brief, scope, tienda, herm) {
  const sub = scopeOf(cat, rec, scope), n = names(analysis, sub), base = sub ? sub.nombre : cat.nombre + (dupName(cat, herm) ? ` (${cat.padre})` : ''), tipo = Cat && Cat.TIPOS[cat.tipo] ? Cat.TIPOS[cat.tipo] : { nota: '' };
  const B = base.toLowerCase(), dm = porDemanda(uniq([...n.principios, ...n.marcas]), brief.delTema, n.marcas), ord = arr => { const pr = dm.lista.filter(x => arr.includes(x)); return [...pr, ...arr.filter(x => !pr.includes(x))]; };
  const marcas = ord(n.marcas).slice(0, 8), prin = ord(n.principios).slice(0, 6), incluye = clean(sub ? sub.desc : cat.incluye);
  const subs = !sub ? rec.arch.filter(x => x.estado !== 'rechazada') : [];
  /* «Qué incluye» es opcional: sin él, la apertura se arma con las subcategorías o, si no hay, con las marcas más buscadas. */
  const resumen = incluye ? incluye.replace(/\.$/, '') : (subs.length ? 'incluye ' + list(subs.slice(0, 5).map(x => x.nombre.toLowerCase())) : (marcas.length ? 'incluye ' + list(marcas.slice(0, 3)) : 'consulta aquí los productos de esta categoría'));
  const h = [`<p>${esc(`${cap(base)} en ${tienda || 'la tienda'}: ${resumen}. Cada ficha reúne sus presentaciones, su laboratorio y su disponibilidad.`)}</p>`];
  if (subs.length) h.push(`<h2>${esc('Subcategorías de ' + B)}</h2>`, `<ul>${subs.map(x => `<li>${linkOrText(x.nombre, verifiedUrl(x))}</li>`).join('')}</ul>`);
  const enl = internalLinks(sub ? { id: sub.id, nombre: sub.nombre } : cat, rec, n.ps, herm);
  if (enl.productos.length) h.push(`<h2>${esc('Productos más consultados de ' + B)}</h2>`, `<ul>${enl.productos.map(x => `<li>${linkOrText(x.nombre, x.url)}</li>`).join('')}</ul>`);
  if (marcas.length || prin.length) { const top = dm.conDatos ? dm.lista.slice(0, 3) : marcas.slice(0, 3); h.push(`<h2>${esc(top.length ? `${cap(base)}: ${list(top)}` : 'Marcas y principios activos de ' + B)}</h2>`, `<p>${esc([marcas.length ? `Entre las marcas de ${B} están ${list(marcas)}.` : '', prin.length ? `Los principios activos que encontrarás incluyen ${list(prin)}.` : '', 'Un mismo principio activo puede comercializarse con distintas marcas, así que conviene comparar presentaciones antes de elegir.'].filter(Boolean).join(' '))}</p>`); }
  if (enl.categorias.length) h.push('<h2>Categorías relacionadas</h2>', `<ul>${enl.categorias.map(x => `<li>${linkOrText(x.nombre, x.url)}</li>`).join('')}</ul>`);
  h.push(`<h2>${esc('Cómo elegir ' + B)}</h2>`, `<p>${esc('Puedes buscar por el nombre comercial, por el principio activo o por la presentación. Si tienes dudas sobre cuál elegir, consulta a tu médico o a un profesional de la salud.')}</p>`);
  if (tipo.nota) h.push('<h2>Información importante</h2>', `<p>${esc(tipo.nota)}</p>`);
  return h.join('\n');
}
/* Preguntas frecuentes listas para pegar: un H2 y cada pregunta como H3. */
function faqHtml(items, base) {
  const fs = (items || []).filter(f => f && f.q && f.a); if (!fs.length) return '';
  return [`<h2>${esc('Preguntas frecuentes sobre ' + String(base || '').toLowerCase())}</h2>`, ...fs.map(f => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`)].join('\n');
}
function genFaq(cat, rec, analysis, brief, scope, tienda, h) {
  const sub = scopeOf(cat, rec, scope), n = names(analysis, sub), base = sub ? sub.nombre : cat.nombre + (dupName(cat, h) ? ` (${cat.padre})` : ''), B = base.toLowerCase(), out = [];
  const dm = porDemanda(uniq([...n.principios, ...n.marcas]), brief.delTema, n.marcas), ord = arr => { const pr = dm.lista.filter(x => arr.includes(x)); return [...pr, ...arr.filter(x => !pr.includes(x))]; };
  const marcas = ord(n.marcas), prin = dm.conDatos ? dm.lista.filter(x => n.principios.includes(x)) : n.principios;
  if (marcas.length) out.push({ q: `¿Qué productos de ${B} hay en ${tienda || 'la tienda'}?`, a: `${cap(B)} incluye ${list(marcas)}. La disponibilidad de cada presentación se confirma en su ficha.`, fuente: 'catálogo de la herramienta', estado: 'pendiente' });
  prin.slice(0, 3).forEach(pr => { const ms = uniq(n.ps.filter(p => fold(p.principio).includes(fold(pr))).map(p => p.marca)); if (ms.length) out.push({ q: `¿Qué marcas de ${B} tienen ${pr}?`, a: `En ${B} aparece${ms.length === 1 ? '' : 'n'} ${list(ms)} con ${pr} como principio activo.`, fuente: 'catálogo de la herramienta', estado: 'pendiente' }); });
  if ((brief.delTema || []).some(k => /precio|costo|cuanto|cuánto|cuesta|barato/.test(fold(k.term)))) out.push({ q: `¿Cuánto cuestan los productos de ${B}?`, a: 'El precio depende de la presentación y se muestra en la ficha de cada producto.', fuente: 'consultas de Search Console', estado: 'pendiente' });
  out.push({ q: '¿Cuál es la diferencia entre la marca comercial y el principio activo?', a: 'El principio activo es la sustancia del medicamento; la marca comercial es el nombre con el que cada laboratorio lo comercializa. Un mismo principio activo puede tener varias marcas.', fuente: 'información general', estado: 'pendiente' });
  if (n.ps.length && n.ps.every(p => p.receta === 'si')) out.push({ q: `¿Los productos de ${B} requieren receta médica?`, a: 'Los productos de esta categoría están declarados como medicamentos que requieren receta médica.', fuente: 'campo «receta» de cada producto', estado: 'pendiente' });
  return out;
}
const GEN = { metaTitle: genMetaTitle, metaDescription: genMetaDescription, short: genShort, long: genLong, faq: genFaq };
const delivKey = (scope, kind) => (scope || 'cat') + ':' + kind;
const textOf = (kind, v) => Array.isArray(v) ? v.map(f => f && typeof f === 'object' ? `${f.q || ''} ${f.a || ''}` : String(f)).join(' ') : String(v == null ? '' : v);
function current(rec, scope, kind) { const d = rec.deliverables[delivKey(scope, kind)]; return d && d.versions.length ? d.versions[d.versions.length - 1] : null; }
/* Guarda una versión nueva sin perder las anteriores. Nada se aprueba solo. */
function saveVersion(rec, scope, kind, value, meta) {
  const k = delivKey(scope, kind), d = rec.deliverables[k] || (rec.deliverables[k] = { scope: scope || 'cat', kind, versions: [] });
  const last = d.versions[d.versions.length - 1];
  if (last && textOf(kind, last.value) === textOf(kind, value)) return last;
  const v = { id: d.versions.length + 1, value, ts: (meta && meta.ts) || new Date().toISOString(), por: (meta && meta.por) || '', origen: (meta && meta.origen) || 'manual', estado: 'pendiente' };
  d.versions.push(v); return v;
}
function approve(rec, scope, kind, id, ts) {
  const d = rec.deliverables[delivKey(scope, kind)]; if (!d) return false;
  const v = d.versions.find(x => x.id === id); if (!v) return false;
  d.versions.forEach(x => { if (x.estado === 'aprobada') x.estado = 'reemplazada'; });
  v.estado = 'aprobada'; v.aprobadaTs = ts || new Date().toISOString(); return true;
}
function generate(cat, rec, analysis, kind, scope, tienda, meta) {
  const brief = buildBrief(cat, rec, analysis);
  const value = GEN[kind](cat, rec, analysis, brief, scope, tienda, (meta && meta.hermanas) || []);
  return saveVersion(rec, scope, kind, value, { origen: 'generado', ts: meta && meta.ts, por: meta && meta.por });
}
function generateAll(cat, rec, analysis, tienda, meta) {
  const scopes = ['cat', ...rec.arch.filter(s => s.estado !== 'rechazada' && s.productos && s.productos.length).map(s => s.id)];
  scopes.forEach(sc => DELIV.forEach(k => generate(cat, rec, analysis, k, sc, tienda, meta)));
}
/* Qué cambió entre dos versiones: palabras agregadas y quitadas. */
function diff(a, b) {
  const wa = clean(textOf('x', a).replace(/<[^>]*>/g, ' ')).split(' ').filter(Boolean), wb = clean(textOf('x', b).replace(/<[^>]*>/g, ' ')).split(' ').filter(Boolean);
  const sa = new Set(wa), sb = new Set(wb);
  return { agregadas: uniq(wb.filter(w => !sa.has(w))), quitadas: uniq(wa.filter(w => !sb.has(w))), igual: wa.join(' ') === wb.join(' ') };
}

/* ---------- ETAPA 5: AUDITORÍA Y PUNTUACIÓN (0 a 100, derivada de comprobaciones reales) ---------- */
const DIM = { estrategia: 20, contenido: 20, productos: 20, arquitectura: 15, metadatos: 10, enlaces: 5, fuentes: 10 };
const DIM_LABEL = { estrategia: 'Estrategia SEO', contenido: 'Calidad del contenido', productos: 'Información de productos y marcas', arquitectura: 'Arquitectura de categorías', metadatos: 'Metadatos', enlaces: 'Enlaces internos', fuentes: 'Calidad y confiabilidad de fuentes' };
const CLAIM_RE = /\b(cura|curan|elimina|garantiza|sin efectos secundarios|100% (?:seguro|eficaz)|el mejor|los mejores|mejor que|milagro|resultados garantizados|sin receta alguna)\b/i;
const GENERIC_RE = /\b(calidad garantizada|somos l[ií]deres|la mejor opci[oó]n|amplia gama|tu mejor aliado|no te lo pierdas)\b/i;
const headingsOk = html => { const hs = [...String(html).matchAll(/<h([1-6])\b/g)].map(m => +m[1]); if (!hs.length) return false; let prev = 1; return hs.every(h => { const ok = h <= prev + 1; prev = h; return ok; }); };
const dupSentences = t => { const s = clean(String(t).replace(/<[^>]*>/g, ' ')).split(/(?<=[.!?])\s+/).map(fold).filter(x => x.length > 40); return s.length - new Set(s).size; };
/* Textos publicables de esta categoría que se parecen demasiado a los de otra. Compara lo último generado o editado (descripción larga, corta y meta description). */
const SIM_MIN = { long: 0.6, short: 0.75, metaDescription: 0.8 };
const palabrasDe = t => new Set(fold(String(t).replace(/<[^>]*>/g, ' ')).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3));
/* Palabras de la plantilla: las que salen aunque la categoría no tenga productos. Se ignoran para que dos categorías no parezcan iguales solo por compartir la estructura. */
const plantilla = {};
function plantillaDe(k) {
  if (plantilla[k]) return plantilla[k];
  const c = { id: '_plantilla', nombre: 'Zzz', padre: '' }, st = empty(), rec = get(st, c.id);
  rec.extra = [{ sku: '', nombre: 'Zzz', marca: 'Zzz', principio: 'zzz', categoria: 'Zzz', fuente: 'tienda', disponibilidad: '', url: '' }];
  try { const an = analyze(c, rec, { items: [], csv: [], ref: [], otherCats: [], state: st }); generate(c, rec, an, k, 'cat', 'Zzz', { hermanas: [] }); plantilla[k] = palabrasDe(current(rec, 'cat', k).value); } catch (e) { plantilla[k] = new Set(); }
  return plantilla[k];
}
function parecido(a, b, k) {
  const T = plantillaDe(k), A = [...palabrasDe(a)].filter(w => !T.has(w)), B = new Set([...palabrasDe(b)].filter(w => !T.has(w)));
  if (A.length < 5 || B.size < 5) return 0;
  const n = A.filter(w => B.has(w)).length; return n / (A.length + B.size - n);
}
/* Textos publicables de esta categoría que se parecen demasiado a los de otra. Compara lo último generado o editado (descripción larga, corta y meta description), sin contar las palabras de la plantilla. */
function similares(cat, rec, otros) {
  const out = [];
  (otros || []).forEach(o => {
    const hit = Object.keys(SIM_MIN).map(k => { const a = current(rec, 'cat', k), b = o.textos && o.textos[k]; return a && b ? { k, s: parecido(a.value, b, k) } : null; }).filter(x => x && x.s >= SIM_MIN[x.k]).sort((x, y) => y.s - x.s)[0];
    if (hit) out.push({ id: o.id, nombre: o.nombre, texto: hit.k, s: Math.round(hit.s * 100) });
  });
  return out.sort((a, b) => b.s - a.s);
}
function audit(cat, rec, analysis, ctx) {
  ctx = ctx || {};
  const checks = []; const add = (dim, id, ok, max, msg, nivel, evid) => checks.push({ dim, id, ok: ok === true, parcial: typeof ok === 'number' ? ok : (ok ? 1 : 0), max, msg: ok === true || ok === 1 ? msg : 'No se cumple: ' + msg.charAt(0).toLowerCase() + msg.slice(1), nivel: ok === true || ok === 1 ? 'ok' : (nivel || 'aviso'), evidencia: evid || '' });
  const brief = buildBrief(cat, rec, analysis), cur = k => { const c = current(rec, 'cat', k); return c ? c.value : null; };
  const mt = cur('metaTitle'), md = cur('metaDescription'), sh = cur('short'), lg = cur('long'), fq = cur('faq');
  const all = [sh, lg, md, mt].filter(Boolean).join(' ');
  /* Estrategia SEO (20) */
  add('estrategia', 'kw-principal', !!brief.principal, 5, 'Hay palabra clave principal.', 'critico', brief.principal);
  add('estrategia', 'kw-en-title', !!mt && fold(mt).startsWith(fold(cat.nombre)), 5, 'El meta title empieza con el nombre de la categoría.', 'aviso', mt || 'sin meta title');
  add('estrategia', 'kw-secundarias', brief.secundarias.length >= 3, 4, 'Hay al menos 3 palabras secundarias.', 'aviso', String(brief.secundarias.length));
  add('estrategia', 'intenciones', Object.keys(brief.porIntencion).length >= 2, 3, 'Se cubren al menos dos intenciones de búsqueda.', 'aviso', Object.keys(brief.porIntencion).join(', '));
  add('estrategia', 'kw-reales', brief.datosReales > 0, 3, `Hay palabras con datos reales de una fuente. ${brief.datosReales ? '' : SIN_DATOS + '.'}`, 'aviso', String(brief.datosReales));
  /* Contenido (20) */
  add('contenido', 'corta', !!sh && words(sh) >= 30, 4, 'La descripción corta existe y tiene al menos 30 palabras.', 'aviso', sh ? words(sh) + ' palabras' : 'no generada');
  add('contenido', 'larga', !!lg && words(lg) >= 150, 4, 'La descripción larga existe y tiene al menos 150 palabras.', 'aviso', lg ? words(lg) + ' palabras' : 'no generada');
  add('contenido', 'encabezados', !!lg && headingsOk(lg), 3, 'Los encabezados siguen una jerarquía correcta.', 'aviso');
  const sim = similares(cat, rec, ctx.otherTexts); add('contenido', 'unico', !sim.length, 3, 'Los textos no se parecen demasiado a los de otras categorías.', 'aviso', sim.length ? sim.map(x => `${x.nombre} (${x.s} %)`).join(', ') : '');
  add('contenido', 'repeticion', !all || dupSentences(all) === 0, 3, 'No hay frases repetidas.', 'aviso');
  add('contenido', 'generico', !GENERIC_RE.test(all), 3, 'No hay texto genérico de relleno.', 'aviso', (all.match(GENERIC_RE) || [])[0] || '');
  add('contenido', 'afirmaciones', !CLAIM_RE.test(all + JSON.stringify(fq || '')), 3, 'No hay afirmaciones sin respaldo (curas, garantías, comparaciones).', 'critico', (all.match(CLAIM_RE) || [])[0] || '');
  /* Productos y marcas (20) */
  const meds = analysis.products.filter(p => p.fuente !== 'encargo' || p.principio);
  add('productos', 'hay-productos', analysis.products.length > 0, 5, 'La categoría tiene productos identificados.', 'critico', String(analysis.products.length));
  add('productos', 'marca', analysis.products.length > 0 && analysis.products.every(p => p.marca), 3, 'Todos los productos tienen marca.', 'aviso');
  add('productos', 'principio', analysis.products.length > 0 && meds.every(p => p.principio), 4, 'Todos los productos tienen principio activo identificado.', 'aviso', analysis.products.filter(p => !p.principio).map(p => p.nombre || p.marca).join(', '));
  add('productos', 'relaciones', !analysis.relaciones.some(r => r.conflicto), 3, 'No hay conflictos entre marca y principio activo.', 'aviso');
  const textLow = fold(all + ' ' + (lg || '')), mencionadas = analysis.relaciones.map(r => r.marca).filter(m => textLow.includes(fold(m)) && !analysis.products.some(p => fold(p.marca) === fold(m)));
  add('productos', 'menciones', mencionadas.length === 0, 3, 'Todo producto mencionado en el texto existe en el catálogo cargado.', 'critico', mencionadas.join(', '));
  add('productos', 'sin-asignar', !rec.arch.length || (ctx.arch ? ctx.arch.sinAsignar.length === 0 : true), 2, 'No hay productos sin subcategoría.', 'aviso', ctx.arch ? String(ctx.arch.sinAsignar.length) : '');
  /* Arquitectura (15) */
  const acept = rec.arch.filter(s => s.estado === 'aceptada' || s.estado === 'existente');
  add('arquitectura', 'subs', acept.length > 0, 4, 'Hay subcategorías aceptadas o existentes.', 'aviso', String(acept.length));
  add('arquitectura', 'subs-vacias', rec.arch.every(s => s.productos.length > 0), 3, 'Ninguna subcategoría está vacía.', 'critico', rec.arch.filter(s => !s.productos.length).map(s => s.nombre).join(', '));
  add('arquitectura', 'redundantes', !(ctx.arch && ctx.arch.redundantes.length), 2, 'No hay subcategorías redundantes.', 'aviso');
  add('arquitectura', 'solapamiento', !(ctx.arch && ctx.arch.compiten.length), 3, 'Las subcategorías no comparten principios activos (posible competencia de intención).', 'posible', ctx.arch ? ctx.arch.compiten.map(c => `${c.a}/${c.b}`).join(', ') : '');
  add('arquitectura', 'compartidos', !analysis.compartidos.length, 3, 'La categoría no comparte productos con otra (posible solapamiento).', 'posible', uniq(analysis.compartidos.map(c => c.producto + '↔' + c.con)).join(', '));
  /* Metadatos (10) */
  add('metadatos', 'mt-len', !!mt && mt.length <= LIM.metaTitle, 3, `Meta title de máximo ${LIM.metaTitle} caracteres.`, 'aviso', mt ? mt.length + ' caracteres' : 'no generado');
  add('metadatos', 'md-len', !!md && md.length <= LIM.metaDescription, 3, `Meta description de máximo ${LIM.metaDescription} caracteres.`, 'aviso', md ? md.length + ' caracteres' : 'no generada');
  add('metadatos', 'md-propia', !!md && md !== sh && md !== lg, 2, 'La meta description no reutiliza otra descripción.', 'aviso');
  const otros = (ctx.otherMeta || []); add('metadatos', 'mt-unico', !!mt && !otros.some(o => fold(o) === fold(mt)), 2, 'El meta title es distinto al de otras categorías.', 'aviso', otros.some(o => fold(o) === fold(mt || '')) ? 'repetido' : '');
  /* Enlaces internos (5) */
  const subsLink = rec.arch.filter(s => s.estado !== 'rechazada'), conUrl = subsLink.filter(s => verifiedUrl(s));
  add('enlaces', 'urls', subsLink.length > 0 && conUrl.length === subsLink.length ? true : (subsLink.length ? conUrl.length / subsLink.length : 0), 3, 'Las subcategorías tienen URL verificada.', 'aviso', `${conUrl.length}/${subsLink.length}`);
  add('enlaces', 'sin-inventadas', !/href="(?!https?:\/\/|\/)/.test(lg || ''), 2, 'No hay enlaces a páginas no verificadas.', 'critico');
  /* Fuentes (10) */
  const verif = analysis.products.filter(p => p.fuente !== 'encargo').length;
  add('fuentes', 'fuente-catalogo', analysis.products.length > 0 && verif === analysis.products.length ? true : (analysis.products.length ? verif / analysis.products.length : 0), 4, 'Los productos vienen del catálogo, no solo de la referencia del encargo.', 'aviso', `${verif}/${analysis.products.length}`);
  add('fuentes', 'fuente-datos', brief.datosReales > 0, 3, 'Hay datos de búsqueda de una fuente real.', 'aviso');
  const conf = analysis.disponibilidad.disponible; add('fuentes', 'disponibilidad', analysis.products.length > 0 && conf === analysis.products.length ? true : (analysis.products.length ? conf / analysis.products.length : 0), 3, 'La disponibilidad de los productos está confirmada.', 'aviso', `${conf}/${analysis.products.length}`);
  const dims = {}; Object.keys(DIM).forEach(d => { const cs = checks.filter(c => c.dim === d), tot = cs.reduce((n, c) => n + c.max, 0) || 1; dims[d] = { max: DIM[d], puntos: Math.round(cs.reduce((n, c) => n + c.parcial * c.max, 0) / tot * DIM[d] * 10) / 10 }; });
  let score = Math.round(Object.values(dims).reduce((n, d) => n + d.puntos, 0));
  const criticos = checks.filter(c => c.nivel === 'critico'), avisos = checks.filter(c => c.nivel === 'aviso' || c.nivel === 'posible');
  if (criticos.length) score = Math.min(score, 69); else if (avisos.length) score = Math.min(score, 95);
  return { score, dims, criticos: criticos.map(c => ({ id: c.id, msg: c.msg, evidencia: c.evidencia })), avisos: avisos.map(c => ({ id: c.id, msg: c.msg, evidencia: c.evidencia, confirmado: c.nivel === 'aviso' })), ok: checks.filter(c => c.nivel === 'ok').map(c => c.id), checks, pendientes: [...criticos, ...avisos].map(c => c.msg), ts: ctx.ts || new Date().toISOString() };
}

/* ---------- RENDIMIENTO: importa CSV de Search Console y GA4 (sin simular nada) ---------- */
function parseCsv(text) {
  const rows = []; let cur = [], f = '', q = false; const s = String(text || '').replace(/^﻿/, ''); const sep = (s.split(/\r?\n/)[0].split(';').length > s.split(/\r?\n/)[0].split(',').length) ? ';' : ',';
  for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === sep) { cur.push(f); f = ''; } else if (c === '\n') { cur.push(f); rows.push(cur); cur = []; f = ''; } else if (c !== '\r') f += c; }
  if (f !== '' || cur.length) { cur.push(f); rows.push(cur); }
  return rows.filter(r => r.some(x => clean(x)));
}
const num = x => { const t = String(x == null ? '' : x).replace('%', '').replace(/\s/g, '').replace(/,(\d{1,2})$/, '.$1').replace(/,/g, ''); const n = parseFloat(t); return Number.isFinite(n) ? n : null; };
const HDR = { query: /^(consulta|query|consultas principales|top queries|palabra)/, page: /^(p[aá]gina|page|url|landing|ruta)/, clicks: /^(clics?|clicks)/, impressions: /^(impresiones|impressions)/, ctr: /^ctr/, position: /^(posici[oó]n|position)/, sessions: /^(sesiones|sessions|sesiones org)/, date: /^(fecha|date|d[ií]a)/ };
function importPerf(text) {
  const rows = parseCsv(text); if (rows.length < 2) return { rows: [], error: 'El archivo no tiene filas de datos.' };
  const head = rows[0].map(h => fold(h)), idx = {}; Object.entries(HDR).forEach(([k, re]) => { const i = head.findIndex(h => re.test(h)); if (i >= 0) idx[k] = i; });
  if (idx.page == null && idx.query == null) return { rows: [], error: 'No encontré columnas de página ni de consulta. Exporta el informe de Search Console (Páginas o Consultas) o el de GA4 con la columna de página.' };
  const out = rows.slice(1).map(r => ({ query: idx.query != null ? clean(r[idx.query]) : '', page: idx.page != null ? clean(r[idx.page]) : '', clicks: idx.clicks != null ? num(r[idx.clicks]) : null, impressions: idx.impressions != null ? num(r[idx.impressions]) : null, ctr: idx.ctr != null ? num(r[idx.ctr]) : null, position: idx.position != null ? num(r[idx.position]) : null, sessions: idx.sessions != null ? num(r[idx.sessions]) : null, date: idx.date != null ? clean(r[idx.date]) : '' })).filter(r => r.query || r.page);
  out.forEach(r => { if (r.ctr == null && r.clicks != null && r.impressions) r.ctr = Math.round(r.clicks / r.impressions * 10000) / 100; });
  return { rows: out, columnas: Object.keys(idx), error: '' };
}
const sum = (a, k) => a.reduce((n, r) => n + (r[k] || 0), 0);
function periodOf(rows, from, to) { return rows.filter(r => !r.date || ((!from || r.date >= from) && (!to || r.date <= to))); }
function bucketKey(d, gran) { if (!d) return 'total'; if (gran === 'mes') return d.slice(0, 7); if (gran === 'semana') { const t = new Date(d + 'T00:00:00Z'); const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day); return t.toISOString().slice(0, 10); } return d; }
function performance(cat, rec, opts) {
  opts = opts || {};
  const url = fold(cat.url || ''), n = slug(cat.nombre), pad = slug(cat.padre || '');
  const seg = p => fold(p).replace(/^https?:\/\/[^/]+/, '').split(/[\/?#]/).map(slug).filter(Boolean);
  /* Lo importado dentro de esta categoría es suyo; lo que viene sin categoría se atribuye por la URL (o por el segmento de ruta con su nombre, y con el del padre si otra se llama igual). */
  const mine = (rec.perf || []).filter(r => r.catId ? r.catId === cat.id : !!r.page && (url ? fold(r.page).includes(url) : (seg(r.page).includes(n) && (!opts.dupName || !pad || seg(r.page).includes(pad)))));
  if (!mine.length) return { vacio: true, nota: SIN_DATOS + '. Carga el CSV de Search Console en el editor de la categoría para ver el rendimiento.' };
  const rows = periodOf(mine, opts.from, opts.to), clicks = sum(rows, 'clicks'), imp = sum(rows, 'impressions');
  const pos = rows.filter(r => r.position != null && r.impressions); const posAvg = pos.length ? Math.round(pos.reduce((a, r) => a + r.position * r.impressions, 0) / (sum(pos, 'impressions') || 1) * 10) / 10 : null;
  const serie = {}; rows.forEach(r => { const k = bucketKey(r.date, opts.gran || 'dia'); const s = serie[k] || (serie[k] = { clicks: 0, impressions: 0, sessions: 0 }); s.clicks += r.clicks || 0; s.impressions += r.impressions || 0; s.sessions += r.sessions || 0; });
  const queries = {}; rows.filter(r => r.query && r.query !== OTRAS).forEach(r => { const q = queries[r.query] || (queries[r.query] = { query: r.query, clicks: 0, impressions: 0, pos: 0, w: 0 }); q.clicks += r.clicks || 0; q.impressions += r.impressions || 0; if (r.position != null) { q.pos += r.position * (r.impressions || 1); q.w += r.impressions || 1; } });
  const qs = Object.values(queries).map(q => ({ query: q.query, clicks: q.clicks, impressions: q.impressions, ctr: q.impressions ? Math.round(q.clicks / q.impressions * 10000) / 100 : null, position: q.w ? Math.round(q.pos / q.w * 10) / 10 : null }));
  const content = fold(Object.values(rec.deliverables).map(d => textOf('x', d.versions[d.versions.length - 1].value)).join(' '));
  const oport = { muchasImpresionesPocosClics: qs.filter(q => q.impressions >= 100 && q.ctr != null && q.ctr < 2), cercaDePrimeraPagina: qs.filter(q => q.position != null && q.position > 3 && q.position <= 10), fueraDelContenido: qs.filter(q => q.impressions >= 20 && !content.includes(fold(q.query))), enSegundaPagina: qs.filter(q => q.position != null && q.position > 10 && q.position <= 20 && q.impressions >= 50), sinBuenPosicionamiento: qs.filter(q => q.position != null && q.position > 20) };
  const out = { vacio: false, clicks, impresiones: imp, ctr: imp ? Math.round(clicks / imp * 10000) / 100 : null, posicion: posAvg, sesiones: sum(rows, 'sessions') || null, serie, consultas: qs.sort((a, b) => b.clicks - a.clicks), oportunidades: oport };
  if (opts.compareFrom && opts.compareTo) { const b = periodOf(mine, opts.compareFrom, opts.compareTo); out.comparacion = { clicks: sum(b, 'clicks'), impresiones: sum(b, 'impressions'), deltaClicks: clicks - sum(b, 'clicks'), deltaImpresiones: imp - sum(b, 'impressions') }; }
  return out;
}
/* Un archivo de meses enteros puede traer cientos de miles de filas. Se conservan las de más impresiones (tope `max`) y el resto se suma
 * por fecha en una fila «(otras consultas)»: los totales y las series quedan completos, y el navegador no se traba. */
const OTRAS = '(otras consultas)';
function compactPerf(rows, max) {
  max = max || 30000; if (rows.length <= max) return { rows, recortadas: 0 };
  const idx = rows.map((r, i) => i).sort((a, b) => (rows[b].impressions || 0) - (rows[a].impressions || 0)), keep = new Set(idx.slice(0, max)), otras = {};
  const out = rows.filter((r, i) => keep.has(i));
  rows.forEach((r, i) => { if (keep.has(i)) return; const o = otras[r.date] || (otras[r.date] = { query: OTRAS, page: '', clicks: 0, impressions: 0, ctr: null, position: null, sessions: null, date: r.date }); o.clicks += r.clicks || 0; o.impressions += r.impressions || 0; if (r.sessions != null) o.sessions = (o.sessions || 0) + r.sessions; });
  Object.values(otras).forEach(o => { o.ctr = o.impressions ? Math.round(o.clicks / o.impressions * 10000) / 100 : null; out.push(o); });
  return { rows: out, recortadas: rows.length - max };
}
/* Canibalización: una misma consulta que trae tráfico a más de una página. */
function cannibal(rows) { const m = {}; rows.filter(r => r.query && r.page).forEach(r => { (m[r.query] = m[r.query] || new Set()).add(r.page); }); return Object.entries(m).filter(([, s]) => s.size > 1).map(([q, s]) => ({ query: q, paginas: [...s] })); }
function trends(rows, a, b) { const pa = {}, pb = {}; periodOf(rows, a.from, a.to).forEach(r => { if (r.page) pa[r.page] = (pa[r.page] || 0) + (r.clicks || 0); }); periodOf(rows, b.from, b.to).forEach(r => { if (r.page) pb[r.page] = (pb[r.page] || 0) + (r.clicks || 0); }); const pages = uniq([...Object.keys(pa), ...Object.keys(pb)]); const d = pages.map(p => ({ page: p, antes: pa[p] || 0, ahora: pb[p] || 0, delta: (pb[p] || 0) - (pa[p] || 0) })); return { ganan: d.filter(x => x.delta > 0).sort((x, y) => y.delta - x.delta), pierden: d.filter(x => x.delta < 0).sort((x, y) => x.delta - y.delta) }; }

/* ---------- CATÁLOGO DE LA TIENDA (CSV de importación) ---------- */
const CH = { sku: /^sku$/, nombre: /^(nombre|name|producto|titulo|title)$/, marca: /^(marca|brand)$/, principio: /^(principio|principio activo|sustancia|activo|active)/, categoria: /^(categoria|categoria|category|categories)/, url: /^(url|enlace|link)$/, disponible: /^(disponib|stock|estado|status)/, laboratorio: /^(laboratorio|fabricante)/, ventas: /^(ventas|sales|unidades vendidas)/, destacado: /^(destacado|featured)/, presentacion: /^(presentacion|contenido)/ };
function importCatalog(text) {
  const rows = parseCsv(text); if (rows.length < 2) return { rows: [], error: 'El archivo no tiene filas.' };
  const head = rows[0].map(fold), idx = {}; Object.entries(CH).forEach(([k, re]) => { const i = head.findIndex(h => re.test(h)); if (i >= 0) idx[k] = i; });
  if (idx.sku == null && idx.nombre == null) return { rows: [], error: 'Necesito al menos la columna sku o nombre.' };
  const g = (r, k) => idx[k] != null ? clean(r[idx[k]]) : '';
  const out = rows.slice(1).map(r => { const d = fold(g(r, 'disponible')); return { sku: g(r, 'sku'), nombre: g(r, 'nombre'), marca: g(r, 'marca'), principio: g(r, 'principio'), categoria: g(r, 'categoria'), url: /^(https?:\/\/|\/)/.test(g(r, 'url')) ? g(r, 'url') : '', laboratorio: g(r, 'laboratorio'), presentacion: g(r, 'presentacion'), fuente: 'csv', disponibilidad: /descontinu|discontinu/.test(d) ? 'descontinuado' : /^(si|sí|1|true|disponible|in stock|enabled|habilitado)/.test(d) ? 'disponible' : d ? 'no confirmada (' + d + ')' : 'no confirmada', ventas: idx.ventas != null ? num(r[idx.ventas]) : undefined, destacado: /^(si|sí|1|true)/.test(fold(g(r, 'destacado'))) }; }).filter(p => p.sku || p.nombre);
  return { rows: out, error: '' };
}
/* Caso de validación: carga la referencia del encargo, marcada como tal (no verificada en la tienda). */
function seedCase(st) {
  const mk = (id, nombre, padre, key) => ({ id, nombre, padre, tipo: 'rx', incluye: '', subs: '', demo: true, caso: key });
  const cats = [mk('ci-demo-esp-endo', 'Endocrinología', 'Especialidades', 'A'), mk('ci-demo-gen-endo', 'Endocrinología', 'Medicamentos Generales', 'B')];
  cats.forEach(c => { const r = get(st, c.id); r.extra = REF[c.caso].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: c.nombre, fuente: 'encargo', disponibilidad: 'no confirmada (referencia del encargo)', url: '', demo: true })); });
  st.extraCats = [...(st.extraCats || []).filter(c => !cats.some(n => n.id === c.id)), ...cats];
  st.ref = uniq([...(st.ref || []).map(r => r.marca)]).length ? st.ref : [...REF.A, ...REF.B].map(([marca, principio]) => ({ marca, principio }));
  return cats;
}

/* ---------- EXPORTACIÓN ---------- */
const csvCell = v => { const s = String(v == null ? '' : v); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const toCsv = (head, rows) => [head.join(','), ...rows.map(r => r.map(csvCell).join(','))].join('\n');
function exportCat(cat, rec, analysis, opts) {
  opts = opts || {};
  const items = []; Object.values(rec.deliverables).forEach(d => d.versions.forEach(v => { if (v.estado === 'aprobada' || opts.incluirPendientes) items.push({ scope: d.scope, kind: d.kind, version: v.id, estado: v.estado, value: v.value }); }));
  return {
    schema: 'fichas.ci.export.v1', categoria: { id: cat.id, nombre: cat.nombre, padre: cat.padre || '' }, publicacion: rec.publish, generado: opts.ts || new Date().toISOString(),
    productos: analysis.products.map(p => ({ sku: p.sku, nombre: p.nombre, marca: p.marca, principio: p.principio, fuente: p.fuente, disponibilidad: p.disponibilidad })),
    relaciones: analysis.relaciones.map(r => ({ marca: r.marca, principios: r.principios, verificado: r.verificado, fuentes: r.fuentes })),
    arquitectura: rec.arch.map(s => ({ ...s, aprobada: s.estado === 'aceptada' || s.estado === 'existente' })), palabras: rec.kws, entregables: items,
    pendientes: Object.values(rec.deliverables).flatMap(d => d.versions.filter(v => v.estado === 'pendiente').map(v => ({ scope: d.scope, kind: d.kind, version: v.id }))).length, auditoria: rec.audit
  };
}
const csvProducts = (cat, analysis) => toCsv(['sku', 'nombre', 'marca', 'principio_activo', 'fuente', 'disponibilidad'], analysis.products.map(p => [p.sku, p.nombre, p.marca, p.principio, p.fuente, p.disponibilidad]));
const csvArch = rec => toCsv(['id', 'nombre', 'padre', 'estado', 'intencion', 'palabra_principal', 'palabras_secundarias', 'marcas', 'principios', 'productos', 'url_verificada'], rec.arch.map(s => [s.id, s.nombre, s.padre, s.estado, s.intencion, s.kw, (s.kws || []).join('|'), s.marcas.join('|'), s.principios.join('|'), s.productos.join('|'), verifiedUrl(s)]));
const csvKeywords = rec => toCsv(['termino', 'fuente', 'volumen', 'impresiones', 'clics', 'ctr', 'posicion', 'tendencia', 'fecha', 'intencion', 'categoria', 'confianza'], rec.kws.map(k => [k.term, k.fuente, k.volumen == null ? SIN_DATOS : k.volumen, k.impresiones == null ? SIN_DATOS : k.impresiones, k.clics == null ? SIN_DATOS : k.clics, k.ctr == null ? SIN_DATOS : k.ctr, k.posicion == null ? SIN_DATOS : k.posicion, k.tendencia || SIN_DATOS, k.fecha, k.intencion, k.categoria, k.confianza]));
const csvDeliverables = (rec, opts) => toCsv(['ambito', 'entregable', 'version', 'estado', 'contenido'], Object.values(rec.deliverables).flatMap(d => d.versions.filter(v => v.estado === 'aprobada' || (opts && opts.incluirPendientes)).map(v => [d.scope, d.kind, v.id, v.estado === 'aprobada' ? 'aprobado' : 'propuesta pendiente', d.kind === 'faq' ? faqHtml(v.value, (opts && opts.nombre) || 'esta categoría') : v.value])));

/* ---------- Panel principal ---------- */
function dashboard(cats, st, ctxFor) {
  const rows = cats.map(c => {
    const rec = st.cats[c.id], a = rec && rec.audit, hasContent = rec && Object.keys(rec.deliverables).length;
    const estado = !rec || !(rec.arch.length || hasContent || rec.kws.length) ? 'pendiente' : (a && a.criticos.length ? 'con errores' : (rec.publish && rec.publish.estado === 'publicada' ? 'publicada' : (a && a.score >= 70 && !a.criticos.length ? 'lista para revisión' : 'analizada')));
    let oportunidades = 0, enJuego = 0;
    if (rec && rec.perf && rec.perf.length) {
      const pf = performance(c, rec), o = pf.oportunidades || {}, vistos = new Set();
      ['muchasImpresionesPocosClics', 'cercaDePrimeraPagina', 'enSegundaPagina'].forEach(k => (o[k] || []).forEach(q => { if (!vistos.has(q.query)) { vistos.add(q.query); enJuego += q.impressions || 0; } }));
      oportunidades = Object.values(o).reduce((n, x) => n + x.length, 0);
    }
    return { id: c.id, nombre: c.nombre, padre: c.padre || '', estado, score: a ? a.score : null, oportunidades, enJuego, prioridad: '' };
  });
  const max = Math.max(0, ...rows.map(r => r.enJuego));
  rows.forEach(r => { r.prioridad = !r.enJuego ? '' : (r.enJuego >= max * 0.5 ? 'alta' : (r.enJuego >= max * 0.15 ? 'media' : 'baja')); });
  rows.sort((x, y) => y.enJuego - x.enJuego);
  const n = k => rows.filter(r => r.estado === k).length;
  return { rows, pendientes: n('pendiente'), analizadas: n('analizada'), conErrores: n('con errores'), listas: n('lista para revisión'), publicadas: n('publicada'), oportunidades: rows.reduce((a, r) => a + r.oportunidades, 0) };
}

const api = { similares, setPageLink, syncKws, perfSummary, FUENTE_PROPIA, syncSubs, faqHtml, addSub, removeSub, internalLinks, compactPerf, OTRAS, assign, REF, GRUPOS, DELIV, DELIV_LABEL, DIM, DIM_LABEL, LIM, SIN_DATOS, empty, emptyCat, normalize, get, analyze, assign, relations, relevance, gatherProducts, proposeArchitecture, setSubEstado, verifiedUrl, tree, classifyIntent, candidateKeywords, mergeKeywords, buildBrief, generate, generateAll, saveVersion, approve, current, diff, audit, parseCsv, importPerf, performance, cannibal, trends, importCatalog, seedCase, exportCat, csvProducts, csvArch, csvKeywords, csvDeliverables, dashboard, fold, esc, slug };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasCI = api;
})(typeof self !== 'undefined' ? self : this);
