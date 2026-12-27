'use strict';
/* Revisión final de seguridad y regresión de v48.17. Todo con datos sintéticos; nada de esto es una prueba con catálogo real. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const F = require('../js/logic.js');
const R = require('../js/regulatory.js');
const Bulk = require('../js/bulk.js');
const St = require('../js/structured.js');
const Anom = require('../js/anomalies.js');

const keep = new Set(), meta = F.defMeta();
const clone = o => JSON.parse(JSON.stringify(o));
const sup = { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', modo: 'Texto de modo de uso ORIGINAL', advertencias: 'Texto de advertencias ORIGINAL' };
const med = { marca: 'Marca Ejemplo', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', indicaciones: 'Indicaciones ORIGINALES', posologia: 'Posología ORIGINAL' };
const item = (id, cat, v) => ({ id, sku: 'SKU-' + id, cat, v: clone(v), ai: {}, img: '' });

test('1. integridad: el texto original sigue intacto y no se publica sin confirmar (producto y CSV)', () => {
  const its = [item('a', 'sup', sup), item('b', 'med', med)];
  const antes = JSON.stringify(its);
  const r = its.map(i => F.computeFor(i.cat, i.v, keep, meta));
  const ex = F.magentoBatch(its, keep, meta, F.defExp()); const csv = F.batchCsv(ex);
  assert.equal(JSON.stringify(its), antes, 'calcular y exportar no cambia la ficha guardada');
  for (const x of r) assert.doesNotMatch(x.mg.html + x.mc.text + JSON.stringify(x.mg.faq), /ORIGINAL/);
  assert.doesNotMatch(csv, /ORIGINAL/);
  assert.equal(ex.excluded.sinFuente, 2);
  const sup2 = item('c', 'sup', { ...sup, empaque: 'si' }), med2 = item('d', 'med', { ...med, otc: 'si' });
  assert.match(F.computeFor('sup', sup2.v, keep, meta).mg.html, /ORIGINAL/);
  assert.match(F.computeFor('med', med2.v, keep, meta).mg.html, /ORIGINAL/);
  const rech = F.computeFor('sup', { ...sup, empaque: 'no' }, keep, meta); assert.doesNotMatch(rech.mg.html, /ORIGINAL/);
});

test('1. confirmar y deshacer en lote solo tocan el campo elegido y devuelven la ficha exacta', () => {
  const items = [item('a', 'sup', sup), item('b', 'sup', sup), item('c', 'sup', sup), item('d', 'med', med)];
  const antes = clone(items);
  const undo = Bulk.apply(items, ['a', 'b', 'd'], 'empaque', 'si', F.CATS);
  const por = id => items.find(x => x.id === id);
  assert.equal(por('a').v.empaque, 'si'); assert.equal(por('b').v.empaque, 'si');
  assert.equal(por('c').v.empaque, undefined, 'fuera de la selección no cambia');
  assert.equal(por('d').v.empaque, undefined, 'medicamento no tiene ese campo: no se toca');
  assert.deepEqual(undo.map(u => u.id).sort(), ['a', 'b']);
  for (const id of ['a', 'b']) { const { empaque, ...resto } = por(id).v; assert.deepEqual(resto, antes.find(x => x.id === id).v); }
  assert.equal(Bulk.undo(items, undo), 2);
  assert.deepEqual(items, antes, 'deshacer devuelve todo, incluido «no tenía el campo»');
});

test('3. selección: ids que no existen o no están marcados no se confirman; vacío no hace nada', () => {
  const items = [item('a', 'sup', sup), item('b', 'sup', sup)];
  assert.deepEqual(Bulk.apply(items, ['zzz'], 'empaque', 'si', F.CATS), []);
  assert.deepEqual(Bulk.apply(items, [], 'empaque', 'si', F.CATS), []);
  assert.deepEqual(Bulk.apply(items, ['a'], 'empaque', '', F.CATS), [], 'sin valor no hay cambio');
  assert.ok(items.every(x => x.v.empaque === undefined));
  assert.equal(Bulk.preview(items, ['a'], 'empaque', 'si', F.CATS).length, 1, 'la vista previa solo lista lo marcado');
  const y = Bulk.apply(items, ['a'], 'empaque', 'si', F.CATS); assert.equal(y.length, 1); assert.equal(items[1].v.empaque, undefined);
});

test('1. una importación CSV no puede poner ni cambiar confirmaciones humanas (ni en campo vacío)', () => {
  assert.deepEqual(Bulk.sinConfirmaciones({ modo: 'x', otc: 'si', empaque: 'si' }), { modo: 'x' });
  for (const mode of ['actualizar', 'completar']) {
    const vacio = Bulk.mergeUpdate({ modo: 'a' }, { otc: 'si', empaque: 'si', modo: 'b' }, mode);
    assert.equal(vacio.v.otc, undefined); assert.equal(vacio.v.empaque, undefined);
    const rechazado = Bulk.mergeUpdate({ empaque: 'no', otc: 'no' }, { otc: 'si', empaque: 'si' }, mode);
    assert.equal(rechazado.v.empaque, 'no'); assert.equal(rechazado.v.otc, 'no');
  }
  const plan = Bulk.planRows([{ sku: 'SKU-a', cat: 'sup', v: { empaque: 'si', modo: 'nuevo' } }], [item('a', 'sup', sup)], 'actualizar');
  assert.equal(plan[0].kind, 'actualiza'); assert.equal(plan[0].v.empaque, undefined);
});

test('1. el código de la carga masiva quita las confirmaciones también en filas nuevas', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
  assert.match(src, /const v = Bulk\.sinConfirmaciones\(r\.v\)/);
});

test('2. matriz: 45 controles conectados con su fuente, ninguno aprobado, clasificados', () => {
  const m = R.matrix(); assert.equal(m.length, 47, "45 controles originales + REG-E-001 y REG-B-001 que ya existían en el código");
  const listas = { 'logic.js: RED': F.RED.filter(r => r[2] === 'claim').map(r => r[1]), 'logic.js: COS_CLAIM': F.COS_CLAIM.map(r => r[1]), 'logic.js: COS_MED': F.COS_MED.map(r => r[1]), 'logic.js: AMBER': F.AMBER.map(r => r[1]), 'logic.js: ACC_AMBER': F.ACC_AMBER.map(r => r[1]), 'logic.js: DIS_AMBER': F.DIS_AMBER.map(r => r[1]) };
  const listasPat = { 'logic.js: RED': F.RED.filter(r => r[2] === 'claim'), 'logic.js: COS_CLAIM': F.COS_CLAIM, 'logic.js: COS_MED': F.COS_MED, 'logic.js: AMBER': F.AMBER, 'logic.js: ACC_AMBER': F.ACC_AMBER, 'logic.js: DIS_AMBER': F.DIS_AMBER };
  let conectados = 0;
  for (const x of m) {
    assert.equal(x.aprobador, null); assert.notEqual(x.estado, 'validada');
    if (listas[x.origen]) { assert.ok(listas[x.origen].includes(x.termino), x.id + ' ' + x.termino); assert.ok(x.patron instanceof RegExp); assert.ok(listasPat[x.origen].some(r => r[0].source === x.patron.source), x.id + ' mismo patrón'); conectados++; }
  }
  assert.equal(conectados, Object.values(listas).reduce((n, l) => n + l.length, 0), 'cada término de cada lista tiene su control');
  for (const x of m.filter(y => /^REG-F-/.test(y.id))) assert.ok(Object.keys(F.FUENTE_KEYS).includes(x.categorias[0]) || x.id === 'REG-F-001');
  assert.ok(m.filter(x => x.clase === 'revision').every(x => /no bloquea/i.test(x.restriccion)));
});

test('2. matriz: qué controles bloquean — ninguno bloquea la exportación por sí solo; solo retienen texto o avisan', () => {
  const claim = item('c', 'sup', { ...sup, empaque: 'si', modo: 'Cura el resfriado' });
  const r = F.computeFor('sup', claim.v, keep, meta);
  assert.equal(r.mg.blocked, null, 'una frase prohibida no bloquea la exportación: avisa');
  const ex = F.magentoBatch([claim], keep, meta, F.defExp()); assert.equal(ex.excluded.bloqueadas || 0, 0);
  const sinReceta = F.computeFor('med', { ...med, receta: '' }, keep, meta);
  assert.ok(sinReceta.mg.blocked, 'lo que bloquea es el dato obligatorio faltante (receta, datos vitales), regla de antes, no de la matriz');
  assert.ok(F.magentoBatch([item('m', 'med', { ...med, receta: '' })], keep, meta, F.defExp()).excluded.bloqueadas >= 1);
  const t = F.computeFor('sup', sup, keep, meta);
  assert.deepEqual(t.mg.retenidos.map(x => x.key).sort(), ['advertencias', 'modo'], 'REG-F retiene texto, no bloquea la ficha');
});

test('4. JSON-LD: válido, solo propiedades permitidas, sin precio/GTIN/valoraciones y sin rutas inventadas', () => {
  const permitidas = new Set(['@context', '@type', 'name', 'sku', 'brand', 'description', 'image']);
  for (const [cat, v] of [['sup', { ...sup, empaque: 'si' }], ['med', { ...med, otc: 'si' }]]) {
    const r = St.productJsonLd({ cat, v, sku: 'S1', img: 'https://t.mx/a.jpg' }, { keep, metaCfg: meta });
    assert.equal(r.ok, true);
    assert.deepEqual(JSON.parse(JSON.stringify(r.jsonld)), r.jsonld);
    for (const k of Object.keys(r.jsonld)) assert.ok(permitidas.has(k), 'propiedad no permitida: ' + k);
    assert.deepEqual(Object.keys(r.jsonld.brand).sort(), ['@type', 'name']);
    assert.equal(r.jsonld['@context'], 'https://schema.org');
  }
  assert.equal(St.breadcrumbJsonLd().ok, false); assert.equal(St.breadcrumbJsonLd([{ nombre: 'Inicio' }]).ok, false);
  assert.equal(St.breadcrumbJsonLd([{ nombre: 'A', url: 'http://t.mx/' }]).ok, false, 'http no se acepta');
  const ok = St.breadcrumbJsonLd([{ nombre: 'A', url: 'https://t.mx/' }]); assert.equal(ok.ok, true);
  assert.deepEqual(Object.keys(ok.jsonld).sort(), ['@context', '@type', 'itemListElement']);
});

test('4. JSON-LD no está conectado a la interfaz ni a la exportación (solo se genera)', () => {
  const root = path.join(__dirname, '..');
  for (const f of ['app.js', 'logic.js']) assert.doesNotMatch(fs.readFileSync(path.join(root, 'js', f), 'utf8'), /FichasStructured|structured\.js|productJsonLd/);
  assert.doesNotMatch(F.MAG_HEADER.join(','), /json|ld|schema/i);
});

test('5. CSV Magento: 104 columnas idénticas, con y sin el generador de prueba', () => {
  assert.equal(F.MAG_HEADER.length, 104); assert.equal(new Set(F.MAG_HEADER).size, 104);
  const base = execFileSync('git', ['show', 'HEAD:js/logic.js'], { cwd: path.join(__dirname, '..'), encoding: 'utf8' });
  const hdr = s => (s.match(/MAG_HEADER\s*=\s*\[([\s\S]*?)\]/) || [])[1].replace(/\s+/g, '');
  assert.equal(hdr(fs.readFileSync(path.join(__dirname, '..', 'js', 'logic.js'), 'utf8')), hdr(base), 'MAG_HEADER igual que en el último commit');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mg-'));
  execFileSync('node', [path.join(__dirname, '..', 'scripts', 'gen-magento-prueba.js'), 'P1', 'P2', 'P3', dir]);
  const csv = fs.readFileSync(path.join(dir, 'prueba-importacion.csv'), 'utf8').split(/\r?\n/);
  assert.equal(csv[0].split(',').length, 104); assert.equal(csv[0], F.MAG_HEADER.join(','));
  assert.ok(csv.filter(Boolean).length === 4);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'prueba-esperado.json'), 'utf8')).columnas, 104);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('3. el registro de auditoría del cambio masivo anota qué SKU cambió y se puede deshacer', () => {
  const ev = Anom.event('cambio_masivo', null, { campo: 'empaque', valor: 'si', productos: 2, skus: ['SKU-a', 'SKU-b'] });
  assert.deepEqual(ev.details.skus, ['SKU-a', 'SKU-b']); assert.equal(ev.action, 'cambio_masivo');
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
  assert.match(src, /skus: undo\.map/); assert.match(src, /cambio_masivo_deshecho/);
});
