/*
 * Familias de productos: el mismo producto que solo cambia de concentración o de contenido (volumen, piezas).
 * - La app SUGIERE; nada se agrupa solo. Al confirmar, cada producto guarda `familia` (un id compartido).
 * - Se detecta con los campos, no con la similitud del texto: misma marca, principio activo, forma, laboratorio,
 *   vía y receta, y al menos dos combinaciones distintas de concentración y contenido.
 * - Solo para categorías que tienen concentración y principio activo (medicamentos).
 * - La familia no entra en la huella de aprobación ni en la exportación a Magento: cada producto sigue saliendo suelto.
 * Funciones puras, sin DOM: navegador (window.FichasFamilias) y Node.
 */
(function (root) {
'use strict';

const str = x => String(x == null ? '' : x).trim();
const fold = s => str(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const VARYING = Object.freeze([['concentracion', 'la concentración'], ['contenido', 'el contenido']]);
const SAME = Object.freeze(['marca', 'principio', 'forma', 'laboratorio', 'fabricante', 'via', 'receta']);

const hasField = (c, k) => !!c && c.fields.some(f => f.key === k);
/* ¿Esta categoría admite familias? Necesita concentración y principio activo. */
const eligible = (item, CATS) => { const c = CATS && CATS[item && item.cat]; return hasField(c, 'concentracion') && hasField(c, 'principio'); };

/* Clave de la familia: lo que debe ser igual. null si el producto no puede formar parte de una (falta marca o principio). */
function keyOf(item, CATS) {
  if (!item || !eligible(item, CATS)) return null;
  const v = item.v || {};
  if (!fold(v.marca) || !fold(v.principio)) return null;
  const c = CATS[item.cat];
  return 'fam|' + item.cat + '|' + SAME.filter(k => hasField(c, k)).map(k => fold(v[k])).join('|');
}
const combo = (item, CATS) => { const c = CATS[item.cat], v = item.v || {}; return VARYING.filter(([k]) => hasField(c, k)).map(([k]) => fold(v[k])).join('|'); };

/* Qué campos cambian dentro de un grupo y con qué valores (para decirlo en claro). */
function differences(items, CATS) {
  const out = [];
  if (!items.length) return out;
  const c = CATS[items[0].cat];
  VARYING.forEach(([k, label]) => {
    if (!hasField(c, k)) return;
    const seen = new Map();
    items.forEach(it => { const raw = str((it.v || {})[k]), f = fold(raw); if (!seen.has(f)) seen.set(f, raw); });
    if (seen.size > 1) out.push({ key: k, label, values: [...seen.values()].filter(Boolean) });
  });
  return out;
}
const numKey = s => { const m = /[\d.,]+/.exec(str(s)); return m ? parseFloat(m[0].replace(',', '.')) : NaN; };
const byValue = (a, b) => { const x = numKey(a), y = numKey(b); return (isNaN(x) || isNaN(y) || x === y) ? str(a).localeCompare(str(b), 'es') : x - y; };

function describe(g) {
  const parts = g.diff.map(d => `${d.label}${d.values.length ? ' (' + [...d.values].sort(byValue).join(', ') + ')' : ''}`);
  return `solo ${g.diff.length > 1 ? 'cambian' : 'cambia'} ${parts.join(' y ')}`;
}

/* Familias sugeridas. dismissed: Set de claves descartadas. Un grupo ya confirmado entero (todos con la misma familia) no se sugiere. */
function suggest(items, CATS, o) {
  o = o || {}; const dismissed = o.dismissed || new Set();
  const groups = new Map();
  (items || []).forEach(it => { const k = keyOf(it, CATS); if (!k) return; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); });
  const out = [];
  groups.forEach((list, key) => {
    if (list.length < 2 || dismissed.has(key)) return;
    if (new Set(list.map(it => combo(it, CATS))).size < 2) return;                         // iguales entre sí: eso es un duplicado, no una familia
    const fams = [...new Set(list.map(it => it.familia).filter(Boolean))];
    if (fams.length === 1 && list.every(it => it.familia === fams[0])) return;           // ya confirmada
    const v = list[0].v || {};
    const g = { key, ids: list.map(it => it.id), skus: list.map(it => it.sku || ''), familias: fams, nuevos: list.filter(it => !it.familia).length, label: [v.marca, v.principio, v.forma].map(str).filter(Boolean).join(' · '), diff: differences(list, CATS) };
    g.text = describe(g);
    out.push(g);
  });
  return out.sort((a, b) => b.ids.length - a.ids.length || a.label.localeCompare(b.label, 'es'));
}

/* Variación de redacción dentro de una familia: el primero (el de menor concentración o volumen) queda como siempre (0) y los demás
 * reciben la variación 1 o 2. Con 2 productos hay una variación; con 3 o más, dos. Se guarda en el producto (`famVar`) y no afecta la aprobación. */
const num = x => { const m = String(x || '').replace(',', '.').match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : 0; };
function assignVariants(items, famId) {
  const mem = items.filter(it => it.familia === famId).sort((a, b) => num((a.v || {}).concentracion) - num((b.v || {}).concentracion) || num((a.v || {}).volumen) - num((b.v || {}).volumen) || String(a.sku || '').localeCompare(String(b.sku || ''), 'es', { numeric: true }));
  const k = mem.length >= 3 ? 3 : mem.length === 2 ? 2 : 1;
  mem.forEach((it, i) => { if (k > 1 && i % k) it.famVar = i % k; else delete it.famVar; });
}

/* Confirma: todos los productos del grupo quedan con la misma familia (la que ya tenga alguno, o una nueva). Devuelve el id usado. */
function confirm(items, ids, newId) {
  const set = new Set(ids), mine = items.filter(it => set.has(it.id));
  const famId = (mine.find(it => it.familia) || {}).familia || newId;
  mine.forEach(it => { it.familia = famId; });
  assignVariants(items, famId);
  return famId;
}
/* Saca un producto de su familia; si queda un solo miembro, la familia se deshace sola. */
function leave(items, id) {
  const it = items.find(x => x.id === id); if (!it || !it.familia) return 0;
  const fam = it.familia; delete it.familia; delete it.famVar;
  const rest = items.filter(x => x.familia === fam);
  if (rest.length < 2) rest.forEach(x => { delete x.familia; delete x.famVar; }); else assignVariants(items, fam);
  return 1 + (rest.length < 2 ? rest.length : 0);
}
function dissolve(items, famId) { let n = 0; items.forEach(it => { if (it.familia === famId) { delete it.familia; delete it.famVar; n++; } }); return n; }
const members = (items, famId) => items.filter(it => famId && it.familia === famId);

const api = { assignVariants, keyOf, eligible, differences, describe, suggest, confirm, leave, dissolve, members, fold };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasFamilias = api;
})(typeof self !== 'undefined' ? self : this);
