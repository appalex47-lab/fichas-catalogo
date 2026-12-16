'use strict';
/* Gobierno regulatorio (v48.19): matriz de 47 controles, tipos de control y protección de confirmaciones.
 * TODAS estas pruebas son sintéticas. Ninguna es una validación regulatoria real: no existe aprobación de Legal ni del Responsable Sanitario. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const F = require('../js/logic.js');
const R = require('../js/regulatory.js');
const Rules = require('../js/rules.js');
const Bulk = require('../js/bulk.js');

const root = path.join(__dirname, '..');
const keep = new Set(), meta = F.defMeta();
const CAMPOS = ['id', 'nombre', 'patron', 'condicion', 'categoriasTxt', 'campoAfectado', 'clasificacion', 'fundamento', 'accion', 'severidad', 'tipoControl', 'efecto', 'responsableValidacion', 'aprobacion'];
const base = {
  med: { marca: 'Marca Ejemplo', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', indicaciones: 'Texto de indicaciones', posologia: 'Texto de posología' },
  sup: { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', modo: 'Texto de modo', advertencias: 'Texto de advertencias' }
};
const item = (id, cat, v) => ({ id, sku: 'S-' + id, cat, v: { ...v }, ai: {}, img: '' });

test('matriz: 47 controles = 45 originales + 2 que ya existían en el código; todos con los campos de gobierno', () => {
  const m = R.matrix(); assert.equal(m.length, 47);
  for (const x of m) {
    for (const k of CAMPOS) { if (k === 'patron' || k === 'condicion') continue; assert.ok(x[k] !== undefined && x[k] !== '', `${x.id} sin ${k}`); }
    assert.ok(R.TIPOS_CONTROL[x.tipoControl], x.id); assert.ok(R.CLASIFICACION[x.clasificacion], x.id);
    assert.equal(x.aprobacion, 'Sin aprobar', x.id); assert.equal(x.aprobador, null); assert.equal(x.responsableValidacion, R.RESPONSABLE);
    assert.match(x.fundamento, /[Pp]endiente de validación/, x.id + ': el fundamento nunca se declara acreditado');
  }
  assert.ok(m.some(x => x.id === 'REG-E-001') && m.some(x => x.id === 'REG-B-001'));
});

test('fundamento: solo se cita la NOM que el propio código menciona, marcada como sin verificar', () => {
  const conNom = R.matrix().filter(x => /NOM-141/.test(x.fundamento));
  assert.ok(conNom.length > 0 && conNom.every(x => /^REG-[CM]-/.test(x.id) && x.fundamentoEstado === 'referencia_sin_verificar'));
  assert.ok(R.matrix().filter(x => !/^REG-[CM]-/.test(x.id)).every(x => x.fundamentoEstado === 'pendiente_validacion' || x.id === 'REG-I-001'));
});

test('tipos de control: no todo es bloqueo; solo REG-B-001 bloquea, REG-F-* piden confirmación humana, REG-I-001 informa', () => {
  const t = R.porTipo();
  assert.deepEqual(t.bloqueo, ['REG-B-001']); assert.deepEqual(t.informativo, ['REG-I-001']);
  assert.deepEqual(t.revision_humana.sort(), ['REG-F-001', ...Object.keys(F.FUENTE_KEYS).map(k => 'REG-F-' + k)].sort());
  assert.equal(t.advertencia.length, 47 - 1 - 1 - t.revision_humana.length);
  assert.ok(t.advertencia.every(id => /^REG-[PCMAXDER]-/.test(id)));
});

test('advertencia: prohibido y condicionado avisan pero no cambian la ficha ni impiden exportar (por categoría)', () => {
  const casos = { sup: 'Cura el resfriado', med: 'Elimina el dolor', cos: 'Bloqueador con protección total', dis: 'Diagnóstico clínicamente validado', acc: 'Alivia la artritis', beb: 'Garantiza hidratación' };
  for (const [cat, texto] of Object.entries(casos)) {
    const c = F.CATS[cat]; const campo = c.fields.find(f => !f.type && !f.raw && f.key !== 'marca' && f.key !== 'producto');
    const v = { ...(base[cat] || {}), empaque: 'si', otc: 'si' }; v[campo.key] = texto;
    const antes = JSON.stringify(v);
    const L = F.lint(c, v); assert.ok(L.claim.length + L.amber.length + L.med.length > 0, cat + ': el aviso aparece');
    assert.equal(JSON.stringify(v), antes, cat + ': no se modifica la ficha');
  }
  /* Hallazgo: en higiene (hig) las listas de cosméticos solo descartan la pregunta frecuente; no hay aviso en la ficha. No se cambió el comportamiento. */
  assert.ok(F.faqClaim(F.CATS.hig, 'Trata la irritación') && F.faqClaim(F.CATS.hig, 'Bloqueador solar'));
  assert.equal(F.lint(F.CATS.hig, { marca: 'Trata la irritación' }).med.length, 0, 'higiene: sin aviso en la ficha (diferencia documentada)');
  const claim = item('c', 'sup', { ...base.sup, empaque: 'si', modo: 'Cura el resfriado' });
  assert.equal(F.computeFor('sup', claim.v, keep, meta).mg.blocked, null);
  assert.equal(F.magentoBatch([claim], keep, meta, F.defExp()).excluded.bloqueadas || 0, 0);
});

test('prohibido, condicionado y permitido: cada clasificación se comporta como declara', () => {
  const m = R.matrix();
  const p = m.find(x => x.id === 'REG-P-001'), a = m.find(x => x.id === 'REG-A-001'), i = m.find(x => x.id === 'REG-I-001');
  assert.equal(p.clasificacion, 'prohibido'); assert.equal(a.clasificacion, 'condicionado'); assert.equal(i.clasificacion, 'permitido');
  assert.ok(F.faqClaim(F.CATS.sup, 'Esto cura la gripe'), 'prohibido: la pregunta frecuente con el término se descarta');
  assert.equal(F.faqClaim(F.CATS.cos, 'Para piel sensible'), false, 'condicionado: avisa, no descarta');
  assert.ok(F.lint(F.CATS.cos, { marca: 'Para piel sensible' }).amber.length > 0);
  const dato = F.computeFor('sup', { ...base.sup, empaque: 'si' }, keep, meta); assert.match(dato.title.title, /Marca Ejemplo/, 'permitido: los datos identificativos salen');
});

test('cada categoría tiene controles aplicables y los específicos solo aplican a la suya', () => {
  for (const cat of Object.keys(F.CATS)) { const e = R.entriesFor(cat); assert.ok(e.length > 0, cat); assert.ok(e.some(x => /^REG-F-/.test(x.id)), cat + ' tiene su confirmación'); }
  assert.ok(R.entriesFor('cos').some(x => /^REG-C-/.test(x.id)) && !R.entriesFor('sup').some(x => /^REG-C-/.test(x.id)));
  assert.ok(R.entriesFor('acc').some(x => x.id === 'REG-E-001') && !R.entriesFor('med').some(x => x.id === 'REG-E-001'));
  assert.ok(R.entriesFor('med').some(x => x.id === 'REG-B-001') && !R.entriesFor('cos').some(x => x.id === 'REG-B-001'));
  assert.ok(R.entriesFor('hig').some(x => /^REG-M-/.test(x.id)) && R.entriesFor('hig').some(x => /^REG-C-/.test(x.id)), 'higiene comparte las listas de cosméticos en las preguntas frecuentes');
});

test('bloqueo existente (receta): sin receta no hay descripción ni fila; no se infiere', () => {
  const sinReceta = item('m', 'med', { ...base.med, receta: '', otc: 'si' });
  assert.ok(F.computeFor('med', sinReceta.v, keep, meta).mg.blocked);
  const ex = F.magentoBatch([sinReceta], keep, meta, F.defExp()); assert.ok(ex.excluded.bloqueadas >= 1); assert.equal(ex.rows.length, 0);
});

test('revisión humana: retiene sin confirmar, publica con «Sí», no publica con «No», y deshacer lo vuelve a retener', () => {
  const items = [item('a', 'sup', base.sup), item('b', 'med', base.med)];
  const pub = (i) => { const r = F.computeFor(i.cat, i.v, keep, meta); return r.mg.html + r.mc.text; };
  assert.doesNotMatch(pub(items[0]), /Texto de modo/); assert.doesNotMatch(pub(items[1]), /Texto de indicaciones/);
  const u1 = Bulk.apply(items, ['a'], 'empaque', 'si', F.CATS), u2 = Bulk.apply(items, ['b'], 'otc', 'si', F.CATS);
  assert.match(pub(items[0]), /Texto de modo/); assert.match(pub(items[1]), /Texto de indicaciones/);
  Bulk.undo(items, u1); Bulk.undo(items, u2);
  assert.doesNotMatch(pub(items[0]), /Texto de modo/); assert.doesNotMatch(pub(items[1]), /Texto de indicaciones/);
  assert.equal(items[0].v.modo, 'Texto de modo'); assert.equal(items[1].v.posologia, 'Texto de posología');
  Bulk.apply(items, ['a'], 'empaque', 'no', F.CATS); assert.doesNotMatch(pub(items[0]), /Texto de modo/);
});

test('protección: la IA, los archivos, los conectores y los lotes no pueden establecer confirmaciones', () => {
  for (const f of ['ai.js', 'knowledge.js', 'connector.js']) assert.doesNotMatch(fs.readFileSync(path.join(root, 'js', f), 'utf8'), /['"](otc|empaque)['"]/, f + ' no toca las confirmaciones');
  assert.deepEqual(Bulk.sinConfirmaciones({ otc: 'si', empaque: 'si', modo: 'x' }), { modo: 'x' });
  assert.equal(Bulk.mergeUpdate({}, { otc: 'si', empaque: 'si' }, 'completar').v.otc, undefined);
  const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  assert.match(app, /k==='category'\|\|\(Bulk&&Bulk\.CONFIRMACIONES/, 'el conector omite otc y empaque');
  assert.match(app, /Bulk\.sinConfirmaciones\(r\.v\)/, 'la carga masiva por archivo también');
  const it = item('x', 'sup', base.sup); it.ai = { empaque: 'sugerido' };
  Bulk.apply([it], ['x'], 'empaque', 'si', F.CATS); assert.equal(it.ai.empaque, undefined, 'una persona que confirma reemplaza cualquier marca de IA');
});

test('fichas existentes: calcular, exportar y confirmar no alteran el texto original', () => {
  const its = [item('a', 'sup', base.sup), item('b', 'med', base.med)]; const antes = JSON.stringify(its);
  its.forEach(i => F.computeFor(i.cat, i.v, keep, meta)); F.batchCsv(F.magentoBatch(its, keep, meta, F.defExp()));
  assert.equal(JSON.stringify(its), antes);
  const u = Bulk.apply(its, ['a'], 'empaque', 'si', F.CATS); assert.equal(its[0].v.modo, 'Texto de modo'); Bulk.undo(its, u); assert.equal(JSON.stringify(its), antes);
});

test('exportación: el CSV conserva 104 columnas y cuenta lo retenido', () => {
  const ex = F.magentoBatch([item('a', 'sup', base.sup), item('b', 'sup', { ...base.sup, empaque: 'si' })], keep, meta, F.defExp());
  assert.equal(F.MAG_HEADER.length, 104); assert.equal(ex.excluded.sinFuente, 1);
  assert.doesNotMatch(F.batchCsv(ex).split('\n')[1] || '', /Texto de modo/);
});

test('documentos: la matriz completa está al día con el código y contiene los 47 controles', () => {
  const doc = path.join(root, 'docs', 'MATRIZ_REGULATORIA_COMPLETA.md'), antes = fs.readFileSync(doc, 'utf8');
  execFileSync('node', [path.join(root, 'scripts', 'build-reg-doc.js')]);
  assert.equal(fs.readFileSync(doc, 'utf8'), antes, 'ejecuta npm run doc:reg si cambiaste regulatory.js');
  for (const x of R.matrix()) assert.ok(antes.includes(x.id), x.id);
  assert.match(antes, /47 de 47 controles sin aprobar/);
});

test('interfaz: el documento de reglas muestra la matriz con tipo, fundamento pendiente y estado', () => {
  const html = Rules.buildRulesDoc({ now: new Date('2027-01-05T09:00:00') }).html;
  assert.match(html, /Tipo de control/); assert.match(html, /Responsable de validación/); assert.match(html, /47 de 47 controles/);
  for (const x of R.matrix()) assert.ok(html.includes(x.id), x.id);
  assert.match(html, /Sin aprobar/); assert.doesNotMatch(html, /Aprobada/);
});
