'use strict';
/* Cambios masivos de Productos, ejecutando la interfaz en jsdom. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot, skip, wait } = require('./helpers/boot');

const lote = a => JSON.parse(a.w.localStorage.getItem('fichas.lote.v1') || '[]');
const viaOf = (a, sku) => (lote(a).find(x => x.sku === sku) || { v: {} }).v.via;
const labOf = (a, sku) => (lote(a).find(x => x.sku === sku) || { v: {} }).v.laboratorio;
const setup = async () => {
  const a = boot();
  a.addMed('B1', 'Alfa', '30', { via: 'Oral' });
  a.addMed('B2', 'Beta', '30', { via: '' });
  a.addMed('B3', 'Gama', '30', { via: '' });
  await wait(700);
  return a;
};
const click = (a, sel) => a.d.querySelector(sel).click();

test('masivo: el resumen propone la vía con la evidencia de Productos y exige confirmar el dato regulatorio', { skip }, async () => {
  const a = await setup();
  assert.ok(a.d.querySelector('#lote-body .bulk-box'), 'aparece el resumen');
  assert.match(a.text('#lote-body .bulk-box'), /2 productos sin vía de administración/);
  assert.equal(a.d.querySelector('[data-bk="apply"]'), null, 'vía no tiene «aplicar a todos»');
  click(a, '[data-bk="list"]');
  const dlg = a.d.getElementById('bulk-dlg');
  assert.ok(dlg, 'se abre la lista');
  assert.equal(dlg.querySelectorAll('input[data-pid]:checked').length, 0, 'los datos regulatorios llegan sin marcar');
  dlg.querySelectorAll('input[data-pid]').forEach(c => c.click());
  dlg.querySelector('[data-id="yes"]').click(); await wait(30);
  assert.match(dlg.textContent, /Confirma que revisaste/);
  assert.equal(viaOf(a, 'B2'), undefined, 'sin confirmar no cambia nada');
  dlg.querySelector('input[id$="-c"]').click();
  dlg.querySelector('[data-id="yes"]').click(); await wait(80);
  assert.equal(a.d.getElementById('bulk-dlg'), null);
  assert.equal(viaOf(a, 'B2'), 'Oral'); assert.equal(viaOf(a, 'B3'), 'Oral');
  click(a, '[data-bk="undo"]'); await wait(30);
  assert.ok(!viaOf(a, 'B2') && !viaOf(a, 'B3'), 'deshacer devuelve los productos a como estaban');
  assert.deepEqual(a.errors, []);
});

test('masivo: marcar productos y cambiar el laboratorio muestra antes y después', { skip }, async () => {
  const a = await setup();
  a.d.querySelectorAll('input[data-bksel]').forEach((c, i) => { if (i < 2) { c.checked = true; c.dispatchEvent(new a.w.Event('change', { bubbles: true })); } });
  assert.match(a.text('#bk-count'), /2 marcado/);
  click(a, '[data-bk="change"]');
  const dlg = a.d.getElementById('bulk-dlg');
  assert.ok(dlg);
  const v = dlg.querySelector('input[id$="-v"]'); v.value = 'Pisa'; v.dispatchEvent(new a.w.Event('input', { bubbles: true }));
  assert.equal(dlg.querySelectorAll('tbody tr').length, 2);
  assert.match(dlg.querySelector('tbody').textContent, /Genomma/);
  assert.match(dlg.querySelector('tbody').textContent, /Pisa/);
  dlg.querySelector('[data-id="yes"]').click(); await wait(80);
  const labs = lote(a).map(x => x.v.laboratorio);
  assert.equal(labs.filter(x => x === 'Pisa').length, 2);
  assert.equal(labs.filter(x => x === 'Genomma').length, 1);
  assert.deepEqual(a.errors, []);
});

test('masivo: buscar y reemplazar encuentra los productos con el valor exacto', { skip }, async () => {
  const a = await setup();
  click(a, '[data-bk="replace"]');
  const dlg = a.d.getElementById('bulk-dlg');
  const f = dlg.querySelector('input[id$="-f"]'); f.value = 'genomma'; f.dispatchEvent(new a.w.Event('input', { bubbles: true }));
  const v = dlg.querySelector('input[id$="-v"]'); v.value = 'Genomma Lab'; v.dispatchEvent(new a.w.Event('input', { bubbles: true }));
  assert.equal(dlg.querySelectorAll('tbody tr').length, 3);
  dlg.querySelector('[data-id="yes"]').click(); await wait(80);
  assert.ok(lote(a).every(x => x.v.laboratorio === 'Genomma Lab'));
  assert.deepEqual(a.errors, []);
});

test('masivo: Conocimiento propone el laboratorio de una marca conocida y se aplica a todos con un clic', { skip }, async () => {
  const a = boot();
  a.addMed('K1', 'Tempra', '30', { laboratorio: 'Genomma' });
  await wait(500);
  a.addMed('K2', 'Tempra', '20', { laboratorio: '' });
  a.addMed('K3', 'Tempra', '10', { laboratorio: '' });
  await wait(1500);
  const btn = a.d.querySelector('[data-bk="apply"]');
  assert.ok(btn, 'aparece «Aplicar» para el laboratorio');
  assert.match(a.text('#lote-body .bulk-box'), /2 productos sin laboratorio/);
  btn.click(); await wait(200);
  assert.equal(labOf(a, 'K2'), 'Genomma'); assert.equal(labOf(a, 'K3'), 'Genomma');
  assert.match(a.text('#lote-body .bulk-box'), /Último cambio masivo/);
  assert.deepEqual(a.errors, []);
});

test('masivo: el resumen muestra lo que se corrigió solo', { skip }, async () => {
  const a = boot();
  a.addMed('C1', 'Tempra', '30 pzas');
  await wait(1500);
  assert.match(a.text('#lote-body .bulk-box'), /Se corrigieron solas \(1\)/);
  assert.match(a.text('#lote-body .bulk-box'), /30 piezas/);
  assert.deepEqual(a.errors, []);
});

const MESSY = 'sku,marca,principio activo,concentración,volumen,forma farmacéutica,presentación,laboratorio,vía de administración,receta\nA1,MOUNJARO,TIRZEPATIDA,2.5MG,0.6ML,SOL INY,CAJ C/4 PLUMAS,ELI LILLY,SC,SI\nA2,Tempra,Paracetamol,500MG,,TAB,30 PZAS,Genomma,VO,no';
const loadCsv = async (a, csv) => {
  const f = new a.w.File([csv], 'm.csv', { type: 'text/csv' }), i = a.d.getElementById('bulk-file');
  Object.defineProperty(i, 'files', { value: [f], configurable: true }); i.dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(300);
  const d = a.d.getElementById('bulk-def'); d.value = 'med'; d.dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(300);
};

test('carga masiva: corrige solos la concentración, la forma, la presentación y la vía, y lo avisa antes y después', { skip }, async () => {
  const a = boot();
  await loadCsv(a, MESSY);
  assert.match(a.text('#bulk-status'), /Al agregar se corregirán automáticamente \d+ valores de formato/);
  a.d.querySelector('[data-bulk="add"]').click(); await wait(600);
  const l = JSON.parse(a.w.localStorage.getItem('fichas.lote.v1'));
  const v = sku => l.find(x => x.sku === sku).v;
  assert.deepEqual([v('A1').concentracion, v('A1').forma, v('A1').contenido, v('A1').via, v('A1').volumen], ['2.5 mg', 'Solución inyectable', 'Caja con 4 plumas', 'Subcutánea', '0.6 mL']);
  assert.deepEqual([v('A2').concentracion, v('A2').forma, v('A2').via, v('A2').contenido], ['500 mg', 'Tabletas', 'Oral', '30 piezas']);
  assert.equal(v('A1').marca, 'MOUNJARO', 'la marca no se toca');
  assert.match(a.toast(), /Se corrigieron \d+ valores automáticamente/);
  await wait(1200);
  assert.match(a.text('#lote-body .bulk-box'), /Se corrigieron solas \(\d+\)/);
  assert.match(a.text('#lote-body .bulk-box'), /Solución inyectable/);
  assert.deepEqual(a.errors, []);
});

test('carga masiva: si las correcciones seguras están apagadas en Conocimiento, no se corrige nada', { skip }, async () => {
  const a = boot();
  await a.d.querySelector('[data-nav="conocimiento"]').click(); await wait(500);
  const auto = a.d.getElementById('k-auto'); auto.checked = false; auto.dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(300);
  await loadCsv(a, MESSY);
  assert.doesNotMatch(a.text('#bulk-status'), /se corregirán automáticamente/);
  a.d.querySelector('[data-bulk="add"]').click(); await wait(500);
  const l = JSON.parse(a.w.localStorage.getItem('fichas.lote.v1'));
  assert.equal(l.find(x => x.sku === 'A1').v.concentracion, '2.5MG');
});

test('masivo: las mayúsculas sostenidas se proponen en el resumen y se aplican con un clic', { skip }, async () => {
  const mk = (id, sku, marca, lab) => ({ id, sku, cat: 'med', img: '', ai: {}, v: { marca, concentracion: '10 mg', principio: 'Omeprazol', forma: 'Cápsulas', contenido: '14', laboratorio: lab, via: 'Oral', receta: 'no' } });
  const a = boot({ 'fichas.lote.v1': JSON.stringify([mk('1', 'A1', 'ASOFLON DUO', 'ASOFARMA'), mk('2', 'A2', 'Avastin', 'ASOFARMA')]) });
  await wait(1200);
  assert.match(a.text('#lote-body .bulk-box'), /2 productos tienen ASOFARMA → Asofarma/);
  assert.match(a.text('#lote-body .bulk-box'), /todo en mayúsculas/);
  const btn = [...a.d.querySelectorAll('#lote-body .fix')].find(f => /ASOFARMA/.test(f.textContent)).querySelector('[data-bk="apply"]');
  btn.click(); await wait(300);
  const l = JSON.parse(a.w.localStorage.getItem('fichas.lote.v1'));
  assert.deepEqual(l.map(x => x.v.laboratorio), ['Asofarma', 'Asofarma']);
  assert.equal(l[0].v.marca, 'ASOFLON DUO', 'la marca no cambia hasta que se apruebe su grupo');
  assert.deepEqual(a.errors, []);
});

/* ---------- Carga masiva sobre SKU que ya existen ---------- */
const CSV_UPD = 'sku,marca,principio activo,concentración,forma farmacéutica,presentación,laboratorio,vía de administración,receta\nA1,Tempra Forte,Paracetamol,650 mg,Tabletas,20,Genomma,,si\nB2,Dolofin,Ibuprofeno,400 mg,Tabletas,10,Pisa,Oral,no';
const seed = async () => {
  const a = boot();
  a.addMed('A1', 'Tempra', '30', { indicaciones: 'Alivio del dolor', via: 'Oral', receta: 'no' }); await wait(300);
  const l0 = JSON.parse(a.w.localStorage.getItem('fichas.lote.v1')); l0[0].mtShort = true; a.w.localStorage.setItem('fichas.lote.v1', JSON.stringify(l0));
  return boot(a.ls());
};
const lotes = b => JSON.parse(b.w.localStorage.getItem('fichas.lote.v1'));

test('carga masiva: la vista previa marca los SKU que ya existen y lo que cambiarían', { skip }, async () => {
  const b = await seed(); await wait(300);
  await loadCsv(b, CSV_UPD);
  const t = b.text('#bulk-preview');
  assert.match(t, /1 fila\(s\) coinciden con productos que ya tienes/);
  assert.match(t, /Actualiza un producto existente/);
  assert.match(t, /Cambia: .*Marca/);
  assert.match(t, /Conserva el tuyo en: .*receta/i);
  assert.equal(b.d.getElementById('bulk-mode').value, 'actualizar', 'actualizar solo lo que trae el archivo es lo predeterminado');
});

test('carga masiva: al actualizar pide confirmación, conserva lo que el archivo no trae y no pisa los campos protegidos', { skip }, async () => {
  const b = await seed(); await wait(300);
  await loadCsv(b, CSV_UPD);
  b.d.querySelector('[data-bulk="add"]').click(); await wait(100);
  assert.match(b.text('#confirm-dlg h3'), /Actualizar 1 producto que ya existe/);
  await b.confirm(false); await wait(100);
  assert.equal(lotes(b).length, 1, 'cancelar no cambia nada');
  b.d.querySelector('[data-bulk="add"]').click(); await wait(100);
  await b.confirm(true); await wait(500);
  const l = lotes(b), a1 = l.find(x => x.sku === 'A1');
  assert.equal(l.length, 2);
  assert.equal(a1.v.marca, 'Tempra Forte'); assert.equal(a1.v.concentracion, '650 mg');
  assert.equal(a1.v.indicaciones, 'Alivio del dolor', 'lo que el archivo no trae se conserva');
  assert.equal(a1.v.via, 'Oral', 'un campo vacío en el archivo no borra el dato');
  assert.equal(a1.v.receta, 'no', 'la receta no se pisa');
  assert.equal(a1.mtShort, true, 'las preferencias del producto se conservan');
  assert.match(b.toast(), /1 agregados, 1 actualizados por SKU/);
  assert.deepEqual(b.errors, []);
});

test('carga masiva: completar solo vacíos y omitir no cambian los datos que ya existen', { skip }, async () => {
  const b = await seed(); await wait(300);
  await loadCsv(b, CSV_UPD);
  const mode = v => { const z = b.d.getElementById('bulk-mode'); z.value = v; z.dispatchEvent(new b.w.Event('change', { bubbles: true })); };
  mode('omitir');
  assert.match(b.text('#bulk-preview'), /Se omite: el SKU ya existe/);
  b.d.querySelector('[data-bulk="add"]').click(); await wait(500);
  assert.equal(b.d.getElementById('confirm-dlg'), null, 'omitir no pide confirmación de actualización');
  const l = lotes(b);
  assert.equal(l.find(x => x.sku === 'A1').v.marca, 'Tempra', 'el producto existente no cambió');
  assert.equal(l.length, 2);
  assert.match(b.toast(), /1 omitidos/);
});

test('carga masiva: un SKU que existe en otra categoría no se actualiza', { skip }, async () => {
  const b = await seed(); await wait(300);
  const csv = 'sku,categoría,marca,tipo,sabor,contenido\nA1,bebidas,Fresubin,Nutrición oral,Vainilla,200 mL';
  await loadCsv(b, csv);
  assert.match(b.text('#bulk-preview'), /No se actualiza: el SKU ya existe en otra categoría/);
  b.d.querySelector('[data-bulk="add"]').click(); await wait(500);
  assert.equal(lotes(b).find(x => x.sku === 'A1').v.marca, 'Tempra');
});

test('masivo: no se propone en mayúsculas lo que otra sugerencia pide escribir normal (no vuelve a salir al aplicar)', { skip }, async () => {
  const a = boot();
  a.addMed('M1', 'Tempra', '30', { laboratorio: 'MERCK' });
  await wait(500);
  a.addMed('M2', 'Aspirina', '20', { laboratorio: 'Merck' });
  await wait(1500);
  assert.doesNotMatch(a.text('#lote-body .bulk-box'), /Merck\s*→\s*MERCK/);
  for (let i = 0; i < 3; i++) { const b = a.d.querySelector('[data-bk="apply"]'); if (!b) break; b.click(); await wait(300); }
  assert.equal(labOf(a, 'M1'), 'Merck'); assert.equal(labOf(a, 'M2'), 'Merck');
  assert.equal(a.d.querySelector('[data-bk="apply"]'), null, 'ya no queda nada por aplicar');
  assert.deepEqual(a.errors, []);
});

test('masivo: Aplicar y Descartar se conservan al recargar; las descartadas se pueden volver a mostrar', { skip }, async () => {
  const mk = (id, sku, marca, lab) => ({ id, sku, cat: 'med', img: '', ai: {}, v: { marca, concentracion: '10 mg', principio: 'Omeprazol', forma: 'Cápsulas', contenido: '14', laboratorio: lab, via: 'Oral', receta: 'no' } });
  const a = boot({ 'fichas.lote.v1': JSON.stringify([mk('1', 'A1', 'ASOFLON DUO', 'ASOFARMA'), mk('2', 'A2', 'Avastin', 'ASOFARMA')]) });
  await wait(1200);
  const fix = (x, re) => [...x.d.querySelectorAll('#lote-body .fix')].find(f => re.test(f.textContent));
  assert.ok(fix(a, /ASOFARMA/) && fix(a, /ASOFLON DUO/));
  fix(a, /ASOFARMA/).querySelector('[data-bk="apply"]').click(); await wait(300);        // Aplicar
  fix(a, /ASOFLON DUO/).querySelector('[data-bk="dismiss"]').click(); await wait(100);   // Descartar
  const b = boot(a.ls()); await wait(1200);
  assert.equal(fix(b, /ASOFARMA/), undefined, 'lo aplicado no vuelve');
  assert.equal(fix(b, /ASOFLON DUO/), undefined, 'lo descartado no vuelve');
  assert.match(b.text('#lote-body .bulk-box'), /1 sugerencia descartada/);
  b.d.querySelector('#lote-body [data-bk="undismiss"]').click(); await wait(100);
  assert.ok(fix(b, /ASOFLON DUO/), 'volver a mostrarla');
  assert.deepEqual(b.errors, []);
});
