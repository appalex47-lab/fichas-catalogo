'use strict';
/* Category Intelligence dentro de la app: caso de Endocrinología de punta a punta, versiones, persistencia y exportación. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot, skip, wait } = require('./helpers/boot');

const click = (a, sel) => { const el = a.d.querySelector(sel); assert.ok(el, 'falta ' + sel); el.click(); };
const seedStore = () => { const CIm = require('../js/ci.js'), st = CIm.empty(); CIm.seedCase(st); st.extraCats.forEach(c => { delete c.demo; c.subs = 'Insulinas | https://t.mx/insulinas\nTiroides'; }); return JSON.stringify(st); };
const CI_current = rec => { const d = rec.deliverables['cat:long']; return d ? String(d.versions[d.versions.length - 1].value) : ''; };
const store = a => JSON.parse(a.w.localStorage.getItem('fichas.ci.v1'));

test('CI UI: caso de Endocrinología completo (cargar, analizar, generar, auditar, versionar, aprobar, exportar)', { skip }, async () => {
  const a = boot({ 'fichas.ci.v1': seedStore() }); await wait(1000);
  assert.ok(a.d.getElementById('ci-root')); assert.match(a.d.getElementById('ci-root').textContent, /Category Intelligence/);
  assert.match(a.d.getElementById('ci-root').textContent, /no puede entrar a la tienda por su cuenta/, 'avisa que no consulta la tienda');
  assert.equal(a.d.querySelector('[data-ci="seed"]'), null, 'ya no hay botón de caso de prueba');
  const rows = [...a.d.querySelectorAll('#ci-root tr[data-ciopen]')]; assert.equal(rows.length, 2);
  rows[0].click(); await wait(100);
  assert.ok(a.d.querySelector('[data-cistep="datos"]') && !a.d.querySelector('[data-citab]'), 'abre en el recorrido guiado'); click(a, '[data-ci="vista"]'); await wait(30);
  assert.deepEqual([...a.d.querySelectorAll('[data-citab]')].map(b => b.textContent), ['Resumen', 'Análisis del catálogo', 'Productos y marcas', 'Arquitectura', 'Estrategia SEO', 'Contenidos', 'Auditoría', 'Rendimiento']);
  click(a, '[data-citab="arquitectura"]'); assert.match(a.d.getElementById('ci-body').textContent, /Insulinas/); assert.ok(a.d.querySelector('[data-ci="edit-cat"]'));
  click(a, '[data-citab="resumen"]'); click(a, '[data-ci="run"]'); await wait(200);
  const s = store(a), rec = s.cats['ci-demo-esp-endo'];
  assert.deepEqual(rec.arch.map(x => [x.nombre, x.url]), [['Insulinas', 'https://t.mx/insulinas'], ['Tiroides', '']], 'las subcategorías vienen del editor de la categoría');
  assert.match(a.d.getElementById('ci-body').textContent + CI_current(rec), /Insulinas/);
  assert.ok(rec.kws.length > 10 && rec.audit && rec.audit.score > 0 && rec.audit.score < 100);
  for (const t of ['analisis', 'productos', 'arquitectura', 'seo', 'contenidos', 'auditoria', 'rendimiento']) { click(a, `[data-citab="${t}"]`); await wait(30); assert.ok(a.d.getElementById('ci-body').textContent.length > 40, t); }
  assert.match(a.d.getElementById('ci-body').textContent, /Sin datos disponibles/, 'rendimiento sin datos no simula nada');
  click(a, '[data-citab="contenidos"]');
  const ta = a.d.querySelector('[data-cied="metaTitle"]'); ta.value = 'Endocrinología | Alta Especialidad'; click(a, '[data-ci="savev"][data-k="metaTitle"]'); await wait(50);
  let d = store(a).cats['ci-demo-esp-endo'].deliverables['cat:metaTitle']; assert.equal(d.versions.length, 2); assert.equal(d.versions[1].value, 'Endocrinología | Alta Especialidad'); assert.equal(d.versions[1].estado, 'pendiente');
  click(a, '[data-ci="approve"][data-k="metaTitle"]'); await wait(50);
  d = store(a).cats['ci-demo-esp-endo'].deliverables['cat:metaTitle']; assert.deepEqual(d.versions.map(v => v.estado), ['pendiente', 'aprobada']);
  click(a, '[data-ci="ver"][data-k="metaTitle"][data-v="1"]'); assert.match(a.d.getElementById('ci-diff-metaTitle').textContent, /agrega/);
  click(a, '[data-ci="gen"][data-k="metaDescription"]'); await wait(50); assert.equal(store(a).cats['ci-demo-esp-endo'].deliverables['cat:metaDescription'].versions.length, 1, 'regenerar un entregable no toca los otros ni duplica lo igual');
  assert.equal(store(a).cats['ci-demo-esp-endo'].deliverables['cat:metaTitle'].versions.length, 2);
  const n = a.downloads.length; click(a, '[data-ci="exp-del"]'); await wait(50); assert.equal(a.downloads.length, n + 1);
  const csv = Buffer.from(await a.downloads[n].arrayBuffer()).toString('utf8'); assert.match(csv, /Alta Especialidad/); assert.doesNotMatch(csv, /Esta página reúne/, 'solo lo aprobado');
  click(a, '[data-citab="resumen"]'); const sel = a.d.getElementById('ci-pub'); sel.value = 'publicada'; sel.dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(30);
  assert.equal(store(a).cats['ci-demo-esp-endo'].publish.estado, 'publicada');
  assert.equal(a.d.querySelectorAll('#ci-root form').length, 0); assert.deepEqual(a.errors, []);
});

test('CI UI: lo guardado sobrevive a recargar y el módulo anterior de categorías sigue funcionando', { skip }, async () => {
  const a = boot({ 'fichas.ci.v1': seedStore() }); await wait(800);
  const saved = a.w.localStorage.getItem('fichas.ci.v1');
  const b = boot({ 'fichas.ci.v1': saved }); await wait(800);
  assert.equal(b.d.querySelectorAll('#ci-root tr[data-ciopen]').length, 2);
  assert.ok(b.d.getElementById('cg-new') && b.d.getElementById('cg-list') && b.d.getElementById('cg-editor'), 'el generador anterior sigue en su lugar');
  const c = boot({ 'fichas.ci.v1': '{rota' }); await wait(800); assert.equal(c.d.querySelectorAll('#ci-root tr[data-ciopen]').length, 0, 'datos dañados no rompen la app'); assert.deepEqual(c.errors, []);
});

test('CI UI: importar el catálogo de la tienda cambia la fuente de los productos y la disponibilidad', { skip }, async () => {
  const a = boot({ 'fichas.categorias.v1': JSON.stringify([{ id: 'k1', nombre: 'Endocrinología', padre: 'Especialidades', tipo: 'rx', incluye: '', subs: '' }]) }); await wait(800);
  const input = a.d.getElementById('cg-catalog'), f = new a.w.File(['sku,nombre,marca,principio activo,categoría,disponible\nS1,Mounjaro 5 mg,Mounjaro,tirzepatida,Endocrinología,sí\nS2,Viejo,Viejo,x,Endocrinología,descontinuado'], 'c.csv', { type: 'text/csv' });
  Object.defineProperty(input, 'files', { value: [f], configurable: true }); input.dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(200);
  assert.match(a.d.getElementById('ci-root').textContent, /Catálogo de la tienda importado: 2 productos/);
  a.d.querySelector('#ci-root tr[data-ciopen="k1"]').click(); await wait(50); click(a, '[data-ci="vista"]'); click(a, '[data-citab="analisis"]');
  assert.match(a.d.getElementById('ci-body').textContent, /Confirmados como disponibles: 1/); assert.match(a.d.getElementById('ci-body').textContent, /Descontinuados: 1/);
  assert.match(a.d.getElementById('ci-body').textContent, /Sin datos de ventas propios/);
});

test('CI UI: asignar a mano los productos de la herramienta a una categoría', { skip }, async () => {
  const mk = (id, sku, cat) => ({ id, sku, cat: 'med', img: '', ai: {}, v: { marca: 'M' + sku, concentracion: '5 mg', principio: 'Metformina', forma: 'Tabletas', contenido: '30', laboratorio: 'L', via: 'Oral', receta: 'si', categoria: cat } });
  const a = boot({ 'fichas.lote.v1': JSON.stringify([mk('1', 'A1', 'Endocrinología'), mk('2', 'A2', 'Endo'), mk('3', 'A3', 'Endocrinología')]), 'fichas.categorias.v1': JSON.stringify([{ id: 'k1', nombre: 'Endocrinología', padre: '', tipo: 'rx', incluye: '', subs: '' }]) }); await wait(900);
  a.d.querySelector('#ci-root tr[data-ciopen="k1"]').click(); await wait(50); click(a, '[data-ci="vista"]'); click(a, '[data-citab="productos"]');
  const boxes = () => [...a.d.querySelectorAll('[data-ciassign]')], on = () => boxes().filter(b => b.checked).map(b => b.dataset.ciassign);
  assert.deepEqual(on().sort(), ['A1', 'A3']); assert.match(a.d.getElementById('ci-body').textContent, /Asignar productos de la herramienta \(2 de 3\)/);
  const tog = (sku, v) => { const b = boxes().find(x => x.dataset.ciassign === sku); b.checked = v; b.dispatchEvent(new a.w.Event('change', { bubbles: true })); };
  tog('A2', true); await wait(30); tog('A3', false); await wait(30);
  assert.deepEqual(on().sort(), ['A1', 'A2']);
  const rec = store(a).cats.k1; assert.deepEqual(rec.products, ['A2']); assert.deepEqual(rec.exclude, ['A3']);
  assert.match(a.d.getElementById('ci-body').textContent, /Metformina/); assert.deepEqual(a.errors, []);
  assert.equal(JSON.parse(a.w.localStorage.getItem('fichas.lote.v1'))[2].v.categoria, 'Endocrinología', 'la ficha no cambia');
});

test('CI UI: las categorías de prueba que ya estaban guardadas se borran al abrir', { skip }, async () => {
  const CIm = require('../js/ci.js'), st = CIm.empty(); CIm.seedCase(st);
  const a = boot({ 'fichas.ci.v1': JSON.stringify(st) }); await wait(1000);
  assert.equal(a.d.querySelectorAll('#ci-root tr[data-ciopen]').length, 0);
  assert.deepEqual(store(a).extraCats, []); assert.deepEqual(a.errors, []);
});

test('CI UI: al crear la categoría se pide primero el CSV de Search Console y se carga al guardarla', { skip }, async () => {
  const a = boot(); await wait(1000);
  const lbl = a.d.querySelector('label[for="cg-gsc"]'); assert.ok(lbl && /Primero/.test(lbl.textContent));
  assert.ok(a.d.getElementById('cg-gsc').compareDocumentPosition(a.d.getElementById('cg-nombre')) & 4, 'va antes del nombre');
  click(a, '#cg-new'); await wait(50);
  const input = a.d.getElementById('cg-gsc'), f = new a.w.File(['Fecha,Consulta,Página,Clics,Impresiones,CTR,Posición\n2026-03-01,insulina glargina,https://t.mx/lantus,5,300,1.6,6\n2026-03-02,insulina precio,https://t.mx/insulinas,1,200,0.5,12'], 's.csv', { type: 'text/csv' });
  Object.defineProperty(input, 'files', { value: [f], configurable: true });
  a.d.getElementById('cg-nombre').value = 'Insulinas'; a.d.getElementById('cg-nombre').dispatchEvent(new a.w.Event('input', { bubbles: true }));
  click(a, '#cg-save'); await wait(500);
  const cats = JSON.parse(a.w.localStorage.getItem('fichas.categorias.v1')), id = cats[0].id;
  const perf = JSON.parse(a.w.localStorage.getItem('fichas.ci.perf.v1'));
  assert.equal(perf[id].r.length, 2); assert.ok(store(a).cats[id].kws.some(k => k.term === 'insulina glargina'));
  assert.deepEqual(a.errors, []);
});

test('CI UI: recorrido guiado de 4 pasos, con un botón que genera todos los textos', { skip }, async () => {
  const a = boot({ 'fichas.ci.v1': seedStore() }); await wait(1000);
  a.d.querySelector('#ci-root tr[data-ciopen]').click(); await wait(50);
  assert.deepEqual([...a.d.querySelectorAll('[data-cistep]')].map(b => b.textContent.replace('✓ ', '')), ['1. Datos', '2. Subcategorías', '3. Textos', '4. Revisar y exportar']);
  click(a, '[data-cistep="subs"]'); assert.ok(a.d.querySelector('[data-ci="edit-cat"]'));
  click(a, '[data-cistep="textos"]'); click(a, '[data-ci="run"]'); await wait(200);
  const id = Object.keys(store(a).cats).find(k => Object.keys(store(a).cats[k].deliverables).length);
  assert.equal(Object.keys(store(a).cats[id].deliverables).length >= 5, true);
  click(a, '[data-cistep="revisar"]'); assert.match(a.d.getElementById('ci-body').textContent, /Puntuación/);
  click(a, '[data-ci="vista"]'); assert.ok(a.d.querySelector('[data-citab="resumen"]')); assert.deepEqual(a.errors, []);
});

test('CI UI: todo se captura en el editor; un archivo nuevo reemplaza al anterior y las palabras clave propias pasan a Category Intelligence', { skip }, async () => {
  const a = boot(); await wait(1000);
  const csv = n => 'Fecha,Consulta,Página,Clics,Impresiones,CTR,Posición\n' + Array.from({ length: n }, (_, i) => `2026-03-0${1 + i},insulina ${i},https://t.mx/p${i},1,100,1,5`).join('\n');
  const cargar = f => { const input = a.d.getElementById('cg-gsc'); Object.defineProperty(input, 'files', { value: [new a.w.File([csv(f)], 's.csv', { type: 'text/csv' })], configurable: true }); };
  click(a, '#cg-new'); await wait(30);
  const type = (id, v) => { const el = a.d.getElementById(id); el.value = v; el.dispatchEvent(new a.w.Event('input', { bubbles: true })); };
  type('cg-nombre', 'Insulinas'); type('cg-kws', 'insulinas\nmedicamentos para la diabetes'); cargar(3);
  click(a, '#cg-save'); await wait(500);
  const id = JSON.parse(a.w.localStorage.getItem('fichas.categorias.v1'))[0].id;
  assert.equal(JSON.parse(a.w.localStorage.getItem('fichas.ci.perf.v1'))[id].r.length, 3); assert.match(a.text('#cg-out'), /Guardado en este navegador/);
  assert.deepEqual(store(a).cats[id].kws.filter(k => k.fuente === 'ingresada por ti').map(k => k.term), ['insulinas', 'medicamentos para la diabetes']);
  assert.match(a.text('#cg-out'), /3 filas/);
  cargar(2); click(a, '#cg-save'); await wait(500);
  assert.equal(JSON.parse(a.w.localStorage.getItem('fichas.ci.perf.v1'))[id].r.length, 2, 'el archivo nuevo reemplaza, no suma');
  assert.match(a.text('#cg-out'), /2 filas/);
  assert.deepEqual(a.errors, []);
});

test('CI UI: los datos de rendimiento sobreviven a recargar y, si no caben, el editor lo dice', { skip }, async () => {
  const csv = 'Fecha,Consulta,Página,Clics,Impresiones,CTR,Posición\n2026-03-01,insulina,https://t.mx/p,3,100,3,5\n2026-03-02,saxenda,https://t.mx/q,1,50,2,7';
  const subir = async a => { click(a, '#cg-new'); await wait(30); const input = a.d.getElementById('cg-gsc'); Object.defineProperty(input, 'files', { value: [new a.w.File([csv], 's.csv', { type: 'text/csv' })], configurable: true }); const n = a.d.getElementById('cg-nombre'); n.value = 'Insulinas'; n.dispatchEvent(new a.w.Event('input', { bubbles: true })); click(a, '#cg-save'); await wait(500); };
  const a = boot(); await wait(1000); await subir(a);
  const cats = a.w.localStorage.getItem('fichas.categorias.v1'), ci = a.w.localStorage.getItem('fichas.ci.v1'), perf = a.w.localStorage.getItem('fichas.ci.perf.v1');
  const b = boot({ 'fichas.categorias.v1': cats, 'fichas.ci.v1': ci, 'fichas.ci.perf.v1': perf }); await wait(1000);
  const id = JSON.parse(cats)[0].id; b.d.querySelector('#cg-list tr[data-cgid]').click(); await wait(100);
  assert.match(b.text('#cg-out'), /2 filas/, 'tras recargar los datos siguen ahí');
  const c = boot(); await wait(1000);
  const orig = c.w.Storage.prototype.setItem; c.w.Storage.prototype.setItem = function (k, v) { if (k === 'fichas.ci.perf.v1') throw new Error('quota'); return orig.call(this, k, v); };
  await subir(c);
  assert.match(c.text('#cg-out'), /No se pudo guardar/); assert.deepEqual(b.errors, []);
});

test('CI UI: el editor lista las páginas sin emparejar, se asignan a mano y salen como enlace; el respaldo no lleva las filas de Search Console', { skip }, async () => {
  const csv = 'Fecha,Consulta,Página,Clics,Impresiones,CTR,Posición\n2026-03-01,insulina,https://t.mx/p/10234,3,100,3,5\n2026-03-02,saxenda,https://t.mx/blog/x,1,50,2,7';
  const a = boot(); await wait(1000);
  click(a, '#cg-new'); await wait(30); { const n0 = a.d.getElementById('cg-nombre'); n0.value = 'Tiroides'; n0.dispatchEvent(new a.w.Event('input', { bubbles: true })); click(a, '#cg-save'); await wait(300); }
  click(a, '#cg-new'); await wait(30); const input = a.d.getElementById('cg-gsc'); Object.defineProperty(input, 'files', { value: [new a.w.File([csv], 's.csv', { type: 'text/csv' })], configurable: true });
  const n = a.d.getElementById('cg-nombre'); n.value = 'Insulinas'; n.dispatchEvent(new a.w.Event('input', { bubbles: true })); click(a, '#cg-save'); await wait(600);
  [...a.d.querySelectorAll('#cg-list tr[data-cgid]')].find(r => /Insulinas/.test(r.textContent)).click(); await wait(100);
  const sels = [...a.d.querySelectorAll('#cg-out select[data-cgpage]')]; assert.equal(sels.length, 2); assert.match(a.text('#cg-out'), /sin emparejar \(2\)/);
  sels[0].value = 'c:Tiroides'; sels[0].dispatchEvent(new a.w.Event('change', { bubbles: true })); await wait(100);
  const cid = JSON.parse(a.w.localStorage.getItem('fichas.categorias.v1')).find(c => c.nombre === 'Insulinas').id, rec = JSON.parse(a.w.localStorage.getItem('fichas.ci.v1')).cats[cid];
  assert.deepEqual(rec.links, { 'https://t.mx/p/10234': { t: 'c', n: 'Tiroides' } });
  assert.match(a.text('#cg-out'), /sin emparejar \(1\)/);
  const m = a.downloads.length; click(a, '[data-ci="backup"]'); await wait(100);
  const bk = JSON.parse(Buffer.from(await a.downloads[m].arrayBuffer()).toString('utf8'));
  assert.equal(bk.sinRendimiento, true); assert.ok(Object.values(bk.ci.cats).every(r => r.perf.length === 0), 'sin filas de Search Console'); assert.deepEqual(bk.ci.cats[cid].links, rec.links, 'las asignaciones sí van');
  assert.deepEqual(a.errors, []);
});
