'use strict';
/* Familias de productos dentro de la app: sugerir, confirmar, ver, sacar, deshacer y descartar. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot, skip, wait } = require('./helpers/boot');

const mk = (id, sku, marca, conc, extra) => ({ id, sku, cat: 'med', img: '', ai: {}, v: { marca, concentracion: conc, principio: 'Bisoprolol', forma: 'Tabletas', contenido: '30', laboratorio: 'Merck', via: 'Oral', receta: 'si' }, ...extra });
const seed = () => JSON.stringify([mk('1', 'C10', 'Concor', '10 mg'), mk('2', 'C25', 'Concor', '2.5 mg'), mk('3', 'T1', 'Tempra', '500 mg')]);
const fam = a => [...a.d.querySelectorAll('#lote-body .fix[data-fg]')];
const lote = a => JSON.parse(a.w.localStorage.getItem('fichas.lote.v1'));

test('familias UI: se sugiere la familia, se confirma y queda con etiqueta, sin tocar los datos', { skip }, async () => {
  const a = boot({ 'fichas.lote.v1': seed() }); await wait(1200);
  assert.equal(fam(a).length, 1);
  assert.match(fam(a)[0].textContent, /Concor · Bisoprolol · Tabletas: 2 productos, solo cambia la concentración \(2\.5 mg, 10 mg\)/);
  const antes = JSON.stringify(lote(a).map(x => x.v));
  fam(a)[0].querySelector('[data-fam="confirm"]').click(); await wait(200);
  assert.equal(fam(a).length, 0, 'ya no se sugiere');
  const l = lote(a); assert.equal(l[0].familia, l[1].familia); assert.ok(l[0].familia); assert.equal(l[2].familia, undefined);
  assert.equal(JSON.stringify(l.map(x => x.v)), antes, 'los datos no cambian');
  const row = sku => [...a.d.querySelectorAll('#lote-body tr[data-id]')].find(r => r.textContent.includes(sku));
  assert.match(row('C10').querySelector('[data-label="Estado"]').textContent, /Familia · 2/);
  assert.doesNotMatch(row('T1').textContent, /Familia ·/);
  const ev = JSON.parse(a.w.localStorage.getItem('fichas.audit.v1')).filter(e => e.action === 'familia_confirmada');
  assert.equal(ev.length, 1); assert.equal(ev[0].details.productos, 2);
  assert.deepEqual(a.errors, []);
});

test('familias UI: la etiqueta filtra, el selector separa y se puede sacar un producto o deshacer la familia', { skip }, async () => {
  const f = 'F1'; const items = JSON.parse(seed()); items[0].familia = f; items[1].familia = f;
  const a = boot({ 'fichas.lote.v1': JSON.stringify(items) }); await wait(1200);
  assert.equal(a.rows().length, 3);
  const set = v => { const el = a.d.getElementById('lote-fam'); el.value = v; el.dispatchEvent(new a.w.Event('change', { bubbles: true })); };
  set('si'); assert.equal(a.rows().length, 2); set('no'); assert.equal(a.rows().length, 1); assert.match(a.rows()[0].textContent, /T1/); set('todos');
  a.d.querySelector('#lote-body [data-fam="filter"]').click(); await wait(50);
  assert.equal(a.rows().length, 2); assert.match(a.d.getElementById('lote-fam').selectedOptions[0].textContent, /Familia de 2/);
  set('todos'); assert.equal(a.rows().length, 3);
  [...a.d.querySelectorAll('#lote-body tr[data-id]')].find(r => r.textContent.includes('C10')).querySelector('[data-toggle]').click(); await wait(50);       // abrir el detalle
  const det = a.text('#lote-body .lrow-detail'); assert.match(det, /Familia de 2:.*C10 \(10 mg\).*C25 \(2\.5 mg\)/);
  a.d.querySelector('#lote-body [data-fam="leave"]').click(); await wait(100);
  assert.ok(lote(a).every(x => !x.familia), 'con uno solo la familia se deshace');
  assert.deepEqual(a.errors, []);
});

test('familias UI: descartar se conserva al recargar y se puede volver a mostrar; deshacer una familia', { skip }, async () => {
  const a = boot({ 'fichas.lote.v1': seed() }); await wait(1200);
  fam(a)[0].querySelector('[data-fam="dismiss"]').click(); await wait(100);
  const b = boot(a.ls()); await wait(1200);
  assert.equal(fam(b).length, 0); assert.match(b.text('#lote-body .bulk-box'), /1 familia descartada/);
  b.d.querySelector('#lote-body [data-fam="undismiss"]').click(); await wait(100);
  assert.equal(fam(b).length, 1);
  fam(b)[0].querySelector('[data-fam="confirm"]').click(); await wait(100);
  [...b.d.querySelectorAll('#lote-body tr[data-id]')].find(r => r.textContent.includes('C10')).querySelector('[data-toggle]').click(); await wait(50);
  b.d.querySelector('#lote-body [data-fam="dissolve"]').click(); await wait(100);
  assert.ok(lote(b).every(x => !x.familia)); assert.equal(fam(b).length, 1, 'vuelve a sugerirse');
  assert.deepEqual(b.errors, []);
});

test('familias UI: editar un producto de la familia no le quita la familia, y una copia no la hereda', { skip }, async () => {
  const items = JSON.parse(seed()); items[0].familia = 'F1'; items[1].familia = 'F1';
  const a = boot({ 'fichas.lote.v1': JSON.stringify(items) }); await wait(1200);
  const row = [...a.d.querySelectorAll('#lote-body tr[data-id]')].find(r => r.textContent.includes('C10'));
  row.querySelector('[data-edit]').click(); await wait(50);
  a.fill('f-contenido', '60'); a.d.getElementById('add').click(); await wait(150);
  assert.equal(lote(a).find(x => x.sku === 'C10').familia, 'F1');
  const row2 = [...a.d.querySelectorAll('#lote-body tr[data-id]')].find(r => r.textContent.includes('C10'));
  row2.querySelector('[data-dup]').click(); await wait(50);
  a.fill('sku', 'C10B'); a.d.getElementById('add').click(); await wait(150);
  assert.equal(lote(a).find(x => x.sku === 'C10B').familia, undefined, 'la copia no hereda la familia');
  assert.deepEqual(a.errors, []);
});
