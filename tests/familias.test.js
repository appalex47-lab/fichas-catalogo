'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic.js');
const Fam = require('../js/familias.js');
const C = F.CATS;

const med = (id, v, over) => ({ id, sku: id.toUpperCase(), cat: 'med', v: { marca: 'Concor', principio: 'Bisoprolol', concentracion: '10 mg', forma: 'Tabletas', contenido: '30', laboratorio: 'Merck', via: 'Oral', receta: 'si', ...v }, ...over });
const sup = (id, v) => ({ id, sku: id.toUpperCase(), cat: 'sup', v: { marca: 'Y', componente: 'Whey', forma: 'Polvo', contenido: '900 g', fabricante: 'GNC', ...v } });

test('familias: dos productos que solo cambian la concentración se sugieren juntos', () => {
  const g = Fam.suggest([med('a', {}), med('b', { concentracion: '2.5 mg' })], C);
  assert.equal(g.length, 1); assert.deepEqual(g[0].ids, ['a', 'b']);
  assert.equal(g[0].label, 'Concor · Bisoprolol · Tabletas');
  assert.deepEqual(g[0].diff.map(d => d.key), ['concentracion']);
  assert.equal(g[0].text, 'solo cambia la concentración (2.5 mg, 10 mg)', 'valores ordenados por número');
});

test('familias: también cuando cambia el contenido o los dos; el texto lo dice', () => {
  const g = Fam.suggest([med('a', {}), med('b', { contenido: '60' }), med('c', { concentracion: '5 mg', contenido: '60' })], C);
  assert.equal(g.length, 1); assert.deepEqual(g[0].diff.map(d => d.key), ['concentracion', 'contenido']);
  assert.match(g[0].text, /^solo cambian la concentración \(5 mg, 10 mg\) y el contenido \(30, 60\)$/);
});

test('familias: no se sugieren si cambia otra cosa (marca, forma, laboratorio, vía, receta) ni si son iguales entre sí', () => {
  assert.equal(Fam.suggest([med('a', {}), med('b', { marca: 'Otra', concentracion: '5 mg' })], C).length, 0);
  assert.equal(Fam.suggest([med('a', {}), med('b', { forma: 'Solución', concentracion: '5 mg' })], C).length, 0);
  assert.equal(Fam.suggest([med('a', {}), med('b', { laboratorio: 'Pisa', concentracion: '5 mg' })], C).length, 0);
  assert.equal(Fam.suggest([med('a', {}), med('b', { receta: 'no', concentracion: '5 mg' })], C).length, 0);
  assert.equal(Fam.suggest([med('a', {}), med('b', {})], C).length, 0, 'iguales: es un duplicado, no una familia');
});

test('familias: ignora mayúsculas y acentos, y categorías sin concentración o sin marca', () => {
  assert.equal(Fam.suggest([med('a', { laboratorio: 'MÉRCK' }), med('b', { laboratorio: 'merck', concentracion: '5 mg' })], C).length, 1);
  assert.equal(Fam.suggest([sup('a', {}), sup('b', { contenido: '1 kg' })], C).length, 0, 'suplementos no tienen concentración');
  assert.equal(Fam.suggest([med('a', { marca: '' }), med('b', { marca: '', concentracion: '5 mg' })], C).length, 0);
});

test('familias: confirmar deja a todos con el mismo id; lo ya confirmado no se vuelve a sugerir; un producto nuevo se suma', () => {
  const items = [med('a', {}), med('b', { concentracion: '2.5 mg' })];
  const [g] = Fam.suggest(items, C);
  const id = Fam.confirm(items, g.ids, 'F1');
  assert.equal(id, 'F1'); assert.deepEqual(items.map(i => i.familia), ['F1', 'F1']);
  assert.equal(Fam.suggest(items, C).length, 0);
  items.push(med('c', { concentracion: '5 mg' }));
  const [g2] = Fam.suggest(items, C); assert.equal(g2.nuevos, 1, 'solo uno es nuevo');
  assert.equal(Fam.confirm(items, g2.ids, 'OTRO'), 'F1', 'conserva la familia que ya existía');
  assert.deepEqual(items.map(i => i.familia), ['F1', 'F1', 'F1']);
});

test('familias: lo descartado no se sugiere; sacar un producto deshace la familia si queda solo uno', () => {
  const items = [med('a', {}), med('b', { concentracion: '2.5 mg' })];
  const [g] = Fam.suggest(items, C);
  assert.equal(Fam.suggest(items, C, { dismissed: new Set([g.key]) }).length, 0);
  Fam.confirm(items, g.ids, 'F1'); items.push(med('c', { concentracion: '5 mg' })); Fam.confirm(items, ['a', 'b', 'c'], 'F1');
  assert.equal(Fam.leave(items, 'c'), 1); assert.equal(items[2].familia, undefined); assert.equal(items[0].familia, 'F1');
  assert.equal(Fam.leave(items, 'b'), 2, 'queda uno solo: la familia se deshace'); assert.equal(items[0].familia, undefined);
  Fam.confirm(items, ['a', 'b'], 'F2'); assert.equal(Fam.dissolve(items, 'F2'), 2); assert.ok(items.every(i => !i.familia));
});

test('familias: la familia no cambia la huella de aprobación', () => {
  const U = require('../js/ux.js');
  const a = med('a', {}), b = { ...a, familia: 'F1' };
  assert.equal(U.itemSig(a), U.itemSig(b));
});

test('variaciones: con 2 productos hay una variación y con 3 o más, dos; el de menor concentración queda como referencia', () => {
  const mk = (id, c) => ({ id, sku: id, cat: 'med', familia: 'f1', v: { marca: 'Wegovy', principio: 'Semaglutida', concentracion: c } });
  const dos = [mk('b', '1 mg'), mk('a', '0.25 mg')]; Fam.assignVariants(dos, 'f1');
  assert.equal(dos[1].famVar, undefined); assert.equal(dos[0].famVar, 1);
  const tres = [mk('a', '0.25 mg'), mk('b', '1 mg'), mk('c', '0.5 mg')]; Fam.assignVariants(tres, 'f1');
  assert.deepEqual(tres.map(x => x.famVar), [undefined, 2, 1]);
  const cuatro = [...tres, mk('d', '2 mg')]; Fam.assignVariants(cuatro, 'f1');
  assert.deepEqual(cuatro.map(x => x.famVar), [undefined, 2, 1, undefined]);
  Fam.leave(cuatro, 'd'); assert.equal(cuatro[3].famVar, undefined);
  Fam.dissolve(cuatro, 'f1'); assert.ok(cuatro.every(x => !x.famVar && !x.familia));
});

test('variaciones: el título y la descripción cambian con datos reales del producto y la variación 0 es la de siempre', () => {
  const v = { marca: 'Wegovy', concentracion: '1 mg', principio: 'Semaglutida', forma: 'Solución inyectable', contenido: '1 pluma FlexTouch', laboratorio: 'Novo Nordisk', via: 'Subcutánea', receta: 'si' };
  const r = n => F.computeFor('med', v, new Set(), F.defMeta(), { famVar: n });
  assert.equal(r(0).title.title, F.computeFor('med', v, new Set(), F.defMeta()).title.title);
  assert.notEqual(r(1).title.title, r(0).title.title); assert.notEqual(r(2).title.title, r(0).title.title);
  assert.notEqual(r(1).mg.html, r(0).mg.html); assert.notEqual(r(2).mg.html, r(0).mg.html); assert.notEqual(r(1).mg.html, r(2).mg.html);
  [1, 2].forEach(n => { assert.match(r(n).mg.html, /Novo Nordisk/); assert.match(r(n).mg.html, /Subcutánea/); assert.match(r(n).mg.html, /requiere receta/); });
  assert.equal(r(1).meta.mt.text, r(0).meta.mt.text, 'el meta title no cambia');
  assert.ok(!/,/.test(r(1).title.title + r(2).title.title));
});
