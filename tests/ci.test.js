'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const CI = require('../js/ci.js');

const setup = () => { const st = CI.empty(), cats = CI.seedCase(st), out = {}; cats.forEach(c => { const rec = CI.get(st, c.id), an = CI.analyze(c, rec, { ref: st.ref, otherCats: cats, state: st }), ar = CI.proposeArchitecture(c, an, rec.arch); rec.arch = ar.subs; CI.mergeKeywords(rec, CI.candidateKeywords(c, an, rec.arch)); const an2 = CI.analyze(c, rec, { ref: st.ref, otherCats: cats, state: st }); CI.generateAll(c, rec, an2, 'Farmacias Especializadas', { hermanas: cats, ts: '2026-01-01T00:00:00Z' }); rec.audit = CI.audit(c, rec, an2, { arch: ar, otherMeta: [] }); out[c.caso] = { c, rec, an: an2, ar }; }); return { st, cats, out }; };

test('caso de validación: las dos Endocrinología se analizan por separado, con sus productos y sin mezclarlos', () => {
  const { out } = setup();
  assert.equal(out.A.an.products.length, 14); assert.equal(out.B.an.products.length, 12);
  assert.ok(out.A.an.products.every(p => p.fuente === 'encargo'), 'la referencia del encargo se marca como tal');
  assert.ok(out.A.an.products.every(p => /sin confirmar|no confirmada/.test(p.disponibilidad)), 'no se afirma disponibilidad');
  assert.ok(!out.A.an.products.some(p => p.marca === 'Humalog') && !out.B.an.products.some(p => p.marca === 'Mounjaro'));
  assert.deepEqual(out.A.an.compartidos.map(x => x.producto), ['Wegovy']); assert.deepEqual(out.B.an.compartidos.map(x => x.producto), ['Wegovy']);
});
test('relaciones: marca → principio activo con su fuente, sin inventar; Insogen Plus NF queda por verificar', () => {
  const { out } = setup(), r = m => out.B.an.relaciones.find(x => x.marca === m);
  assert.deepEqual(out.A.an.relaciones.find(x => x.marca === 'Ozempic').principios, ['semaglutida']);
  assert.deepEqual(r('Sil Norboral').principios, ['glibenclamida', 'metformina']);
  assert.equal(r('Insogen Plus NF').sinPrincipio, true); assert.deepEqual(r('Insogen Plus NF').principios, []);
  assert.ok(out.B.an.relaciones.every(x => !x.verificado), 'nada de la referencia se presenta como verificado');
  assert.ok(out.B.an.problemas.every(p => p.nivel !== 'critico'));
  assert.ok(out.B.ar.sinAsignar.some(p => p.marca === 'Insogen Plus NF'), 'sin principio, no se asigna a una subcategoría');
});
test('relevancia: sin datos de ventas no se habla de «más vendidos»', () => {
  const { out } = setup(); assert.equal(out.A.an.relevancia.hayVentas, false); assert.match(out.A.an.relevancia.nota, /Sin datos de ventas/);
  const rv = CI.relevance([{ sku: '1', nombre: 'A', ventas: 5 }, { sku: '2', nombre: 'B', ventas: 9 }]); assert.deepEqual(rv.ventasReales.map(p => p.nombre), ['B', 'A']); assert.equal(rv.ventasReales[0].criterio, 'ventas reales');
});
test('arquitectura: subcategorías por familia de principio activo, con razón, estado y sin URLs inventadas', () => {
  const { out } = setup(), a = out.A.rec.arch.map(s => s.nombre);
  assert.ok(['Tratamientos con incretinas', 'Hormona de crecimiento', 'Metabolismo óseo y mineral', 'Enfermedades metabólicas poco frecuentes'].every(n => a.includes(n)));
  assert.ok(out.B.rec.arch.some(s => s.nombre === 'Insulinas' && s.productos.length === 3));
  out.A.rec.arch.forEach(s => { assert.equal(s.estado, 'propuesta'); assert.equal(s.url, ''); assert.equal(CI.verifiedUrl(s), ''); assert.ok(s.razon && s.kw && s.intencion); });
  assert.ok(out.A.ar.sinProductos.length === 0);
  const rec = out.A.rec; CI.setSubEstado(rec, rec.arch[0].id, 'aceptada', { url: 'https://x.mx/c' }); assert.equal(CI.verifiedUrl(rec.arch[0]), 'https://x.mx/c'); CI.setSubEstado(rec, rec.arch[1].id, 'rechazada'); assert.equal(rec.arch[1].estado, 'rechazada');
  assert.equal(CI.verifiedUrl({ url: 'javascript:alert(1)' }), '');
});
test('arquitectura: detecta redundancia y competencia entre subcategorías', () => {
  const c = { id: 'x', nombre: 'Endo', padre: '' }, st = CI.empty(), rec = CI.get(st, 'x'); rec.extra = [{ sku: '1', nombre: 'A', marca: 'A', principio: 'semaglutida', categoria: 'Endo', fuente: 'csv', disponibilidad: 'disponible' }, { sku: '2', nombre: 'B', marca: 'B', principio: 'insulina lispro', categoria: 'Endo', fuente: 'csv', disponibilidad: 'disponible' }];
  const an = CI.analyze(c, rec, {}), ar = CI.proposeArchitecture(c, an, []); assert.equal(ar.subs.length, 2); assert.equal(ar.redundantes.length, 0);
  const dup = [{ ...ar.subs[0], id: 'a1' }, { ...ar.subs[0], id: 'a2', nombre: 'Otra' }]; const r2 = CI.proposeArchitecture(c, an, dup.map(s => ({ ...s, estado: 'aceptada' })));
  assert.ok(r2.redundantes.length >= 1 && r2.compiten.length >= 1);
});
test('estrategia: palabras candidatas sin datos inventados; Search Console aporta datos reales', () => {
  const { out } = setup(), k = out.A.rec.kws;
  assert.ok(k.length > 10 && k.every(x => x.volumen === null && x.impresiones === null && x.confianza === 'baja' && /reglas/.test(x.fuente)));
  const byTerm = t => k.find(x => x.term.toLowerCase() === t);
  assert.equal(byTerm('mounjaro').intencion, 'marca'); assert.equal(byTerm('tirzepatida').intencion, 'principio activo'); assert.equal(byTerm('mounjaro precio').intencion, 'marca');
  assert.equal(CI.classifyIntent('para qué sirve la metformina', { marcas: [], principios: [] }), 'informativa'); assert.equal(CI.classifyIntent('comprar insulina en línea', { marcas: [], principios: [] }), 'comercial');
  assert.match(CI.buildBrief(out.A.c, out.A.rec, out.A.an).nota, /Sin datos disponibles/);
  const imp = CI.importPerf('Consulta,Clics,Impresiones,CTR,Posición\nmounjaro precio,12,900,1.3%,8.2\n"endocrinología, especialista",3,40,7.5%,15'); assert.equal(imp.rows.length, 2); assert.equal(imp.rows[0].ctr, 1.3);
  CI.mergeKeywords(out.A.rec, imp.rows.map(q => ({ term: q.query, fuente: 'Search Console (CSV importado)', volumen: null, impresiones: q.impressions, clics: q.clicks, ctr: q.ctr, posicion: q.position, intencion: 'comercial', categoria: 'Endocrinología', confianza: 'alta' })));
  const b = CI.buildBrief(out.A.c, out.A.rec, out.A.an); assert.equal(b.principal, 'mounjaro precio'); assert.equal(b.datosReales, 2);
});
test('contenidos: cada entregable es independiente, respeta límites y no trae afirmaciones médicas ni URLs inventadas', () => {
  const { out } = setup(); const { rec } = out.A;
  const v = k => CI.current(rec, 'cat', k).value;
  assert.ok(v('metaTitle').length <= 60); assert.ok(v('metaDescription').length <= 155); assert.notEqual(v('metaDescription'), v('short')); assert.notEqual(v('metaDescription'), v('long'));
  assert.match(v('long'), /<h2>/); assert.ok(!/href=/.test(v('long')), 'sin URL verificada no hay enlace');
  assert.ok(Array.isArray(v('faq')) && v('faq').every(f => f.q && f.a && f.fuente && f.estado === 'pendiente'));
  const all = [v('metaTitle'), v('metaDescription'), v('short'), v('long'), JSON.stringify(v('faq'))].join(' ');
  assert.ok(!/\b(cura|elimina|garantiza|el mejor|más vendid)/i.test(all)); assert.ok(!/más vendid/i.test(all));
  CI.saveVersion(rec, 'cat', 'metaTitle', 'Otro título manual'); assert.equal(v('metaTitle'), 'Otro título manual'); assert.equal(CI.current(rec, 'cat', 'short').value, v('short'));
  const sub = rec.arch[0]; assert.ok(CI.current(rec, sub.id, 'metaTitle') && CI.current(rec, sub.id, 'faq') && CI.current(rec, sub.id, 'long'), 'cada subcategoría tiene sus entregables');
});
test('las dos Endocrinología tienen meta title y texto distintos (se distinguen por la categoría padre)', () => {
  const { out } = setup(); const mt = c => CI.current(out[c].rec, 'cat', 'metaTitle').value;
  assert.notEqual(mt('A'), mt('B')); assert.match(mt('A'), /Especialidades/); assert.match(mt('B'), /Medicamentos Generales/);
  const fixed = CI.audit(out.A.c, out.A.rec, out.A.an, { arch: out.A.ar, otherMeta: [mt('B')] }); assert.ok(fixed.ok.includes('mt-unico'));
  const same = CI.audit(out.A.c, out.A.rec, out.A.an, { arch: out.A.ar, otherMeta: [mt('A')] }); assert.ok(same.avisos.some(a => /distinto al de otras/.test(a.msg)));
});
test('versiones: no se pierde nada, se compara, se aprueba una y las demás quedan reemplazadas', () => {
  const rec = CI.emptyCat();
  const a = CI.saveVersion(rec, 'cat', 'short', 'Uno dos tres', { ts: '2026-01-01T00:00:00Z', por: 'Ana' }), b = CI.saveVersion(rec, 'cat', 'short', 'Uno cuatro tres');
  assert.equal(rec.deliverables['cat:short'].versions.length, 2); assert.equal(CI.saveVersion(rec, 'cat', 'short', 'Uno cuatro tres').id, b.id, 'guardar lo mismo no duplica');
  assert.equal(a.por, 'Ana'); assert.deepEqual(CI.diff(a.value, b.value), { agregadas: ['cuatro'], quitadas: ['dos'], igual: false });
  assert.ok(CI.approve(rec, 'cat', 'short', 1)); assert.ok(CI.approve(rec, 'cat', 'short', 2)); assert.deepEqual(rec.deliverables['cat:short'].versions.map(v => v.estado), ['reemplazada', 'aprobada']); assert.equal(CI.approve(rec, 'cat', 'short', 9), false);
});
test('auditoría: la puntuación sale de comprobaciones; con críticos no pasa de 69 y nunca da 100 con advertencias', () => {
  const { out } = setup(); const au = out.A.rec.audit;
  assert.ok(au.score < 100 && au.checks.length >= 30); assert.equal(Object.values(CI.DIM).reduce((a, b) => a + b, 0), 100);
  assert.ok(au.avisos.some(a => /datos reales/.test(a.msg)), 'avisa que no hay datos reales'); assert.ok(au.avisos.some(a => /catálogo, no solo de la referencia/.test(a.msg)), 'avisa que los productos son del encargo');
  const c = out.A.c, rec = out.A.rec, an = out.A.an;
  CI.saveVersion(rec, 'cat', 'long', '<h2>Hola</h2><p>Este medicamento cura la diabetes y garantiza resultados. Mencionamos Mounjaro y Zepbound.</p>');
  const bad = CI.audit(c, rec, { ...an, relaciones: [...an.relaciones, { marca: 'Zepbound', principios: [], fuentes: ['encargo'] }] }, { arch: out.A.ar });
  assert.ok(bad.criticos.some(x => /afirmaciones sin respaldo/.test(x.msg)) && bad.criticos.some(x => /mencionado en el texto existe/.test(x.msg)));
  assert.ok(bad.score <= 69);
  const vacio = CI.audit({ id: 'z', nombre: 'Vacía' }, CI.emptyCat(), CI.analyze({ id: 'z', nombre: 'Vacía' }, CI.emptyCat(), {}), {}); assert.ok(vacio.criticos.some(x => /productos identificados/.test(x.msg))); assert.ok(vacio.score <= 69);
  const again = CI.audit(c, rec, an, { arch: out.A.ar }); assert.equal(typeof again.score, 'number', 'se puede repetir');
});
test('rendimiento: importa Search Console, calcula periodos y detecta oportunidades sin simular datos', () => {
  const c = { id: 'p', nombre: 'Endocrinología' }, rec = CI.emptyCat();
  assert.equal(CI.performance(c, rec).vacio, true); assert.match(CI.performance(c, rec).nota, /Sin datos disponibles/);
  const csv = 'Fecha,Consulta,Página,Clics,Impresiones,Posición\n2026-01-01,insulina precio,https://t.mx/endocrinologia,1,300,6\n2026-01-02,insulina precio,https://t.mx/endocrinologia,0,200,6\n2026-01-09,mounjaro,https://t.mx/endocrinologia,20,400,2\n2026-01-09,glucagon,https://t.mx/otra,1,50,25';
  const r = CI.importPerf(csv); assert.equal(r.rows.length, 4); rec.perf = r.rows;
  const p = CI.performance(c, rec, { gran: 'semana' }); assert.equal(p.vacio, false); assert.equal(p.clicks, 21); assert.equal(p.impresiones, 900); assert.equal(p.ctr, 2.33);
  assert.deepEqual(Object.keys(p.serie), ['2025-12-29', '2026-01-05']);
  assert.equal(p.oportunidades.muchasImpresionesPocosClics[0].query, 'insulina precio'); assert.ok(p.oportunidades.cercaDePrimeraPagina.some(q => q.query === 'insulina precio'));
  assert.ok(p.oportunidades.fueraDelContenido.some(q => q.query === 'mounjaro'));
  const cmp = CI.performance(c, rec, { from: '2026-01-05', to: '2026-01-31', compareFrom: '2026-01-01', compareTo: '2026-01-04' }); assert.equal(cmp.comparacion.deltaClicks, 19);
  const rows = [{ query: 'q', page: 'a' }, { query: 'q', page: 'b' }]; assert.equal(CI.cannibal(rows).length, 1);
  const t = CI.trends([{ page: 'a', clicks: 5, date: '2026-01-01' }, { page: 'a', clicks: 1, date: '2026-02-01' }, { page: 'b', clicks: 0, date: '2026-01-01' }, { page: 'b', clicks: 4, date: '2026-02-01' }], { from: '2026-01-01', to: '2026-01-31' }, { from: '2026-02-01', to: '2026-02-28' }); assert.equal(t.ganan[0].page, 'b'); assert.equal(t.pierden[0].page, 'a');
  assert.match(CI.importPerf('a,b\n1,2').error, /columnas/); assert.match(CI.importPerf('').error, /filas/);
  assert.equal(CI.importPerf('Consulta;Clics;Impresiones\nx;1;10').rows[0].impressions, 10, 'acepta punto y coma');
});
test('catálogo CSV: la disponibilidad solo se confirma si el archivo lo dice; ventas reales solo si vienen', () => {
  const r = CI.importCatalog('sku,nombre,marca,principio activo,categoría,url,disponible,ventas\n1,Mounjaro 5,Mounjaro,tirzepatida,Endocrinología,https://t.mx/m,sí,40\n2,Viejo,Viejo,x,Endocrinología,javascript:x,descontinuado,\n3,Otro,Otro,y,Otra,,');
  assert.equal(r.rows[0].disponibilidad, 'disponible'); assert.equal(r.rows[1].disponibilidad, 'descontinuado'); assert.equal(r.rows[1].url, ''); assert.match(r.rows[2].disponibilidad, /no confirmada/);
  const c = { id: 'e', nombre: 'Endocrinología' }, an = CI.analyze(c, CI.emptyCat(), { csv: r.rows });
  assert.equal(an.products.length, 2); assert.equal(an.disponibilidad.disponible, 1); assert.equal(an.disponibilidad.descontinuado, 1); assert.equal(an.relevancia.hayVentas, true);
  assert.match(CI.importCatalog('x,y\n1,2').error, /sku o nombre/);
});
test('exportación: lo aprobado se separa de lo pendiente y los CSV traen «Sin datos disponibles»', () => {
  const { out } = setup(), { c, rec, an } = out.A;
  assert.equal(CI.exportCat(c, rec, an).entregables.length, 0, 'nada aprobado todavía');
  CI.approve(rec, 'cat', 'metaTitle', 1); const e = CI.exportCat(c, rec, an); assert.equal(e.entregables.length, 1); assert.equal(e.entregables[0].estado, 'aprobada'); assert.ok(e.pendientes > 0);
  assert.ok(CI.exportCat(c, rec, an, { incluirPendientes: true }).entregables.length > 1);
  assert.match(CI.csvKeywords(rec), /Sin datos disponibles/); assert.match(CI.csvArch(rec), /Hormona de crecimiento/); assert.match(CI.csvProducts(c, an), /Mounjaro/);
  assert.equal(CI.csvDeliverables(rec).split('\n').length, 2); assert.ok(CI.csvDeliverables(rec, { incluirPendientes: true }).split('\n').length > 5);
});
test('persistencia: normalize acepta basura y conserva lo guardado', () => {
  assert.deepEqual(CI.normalize(null), CI.empty()); assert.deepEqual(CI.normalize('x'), CI.empty());
  const { st } = setup(); const back = CI.normalize(JSON.parse(JSON.stringify(st)));
  assert.equal(Object.keys(back.cats).length, 2); assert.equal(back.extraCats.length, 2); assert.equal(back.cats['ci-demo-esp-endo'].deliverables['cat:metaTitle'].versions.length, 1);
  assert.ok(CI.normalize({ cats: { a: { arch: [1] } } }).cats.a.brief, 'completa lo que falte');
});
test('panel principal: cuenta categorías por estado', () => {
  const { st, cats } = setup(); const d = CI.dashboard(cats, st); assert.equal(d.rows.length, 2); assert.equal(d.pendientes, 0); assert.equal(d.pendientes + d.analizadas + d.conErrores + d.listas + d.publicadas, 2);
  st.cats[cats[0].id].publish.estado = 'publicada'; st.cats[cats[0].id].audit.criticos = []; assert.ok(CI.dashboard(cats, st).publicadas + CI.dashboard(cats, st).listas + CI.dashboard(cats, st).analizadas >= 1);
  assert.equal(CI.dashboard([{ id: 'n', nombre: 'Nueva' }], CI.empty()).pendientes, 1);
});

test('revisión: comparar FAQ detecta cambios; la referencia del encargo no se cuela en categorías reales; leer no escribe', () => {
  const a = [{ q: 'P', a: 'uno' }], b = [{ q: 'P', a: 'dos' }]; assert.equal(CI.diff(a, b).igual, false); assert.deepEqual(CI.diff(a, b).agregadas, ['dos']);
  const st = CI.empty(); CI.seedCase(st); const real = { id: 'real', nombre: 'Vitaminas' };
  assert.equal(CI.analyze(real, CI.emptyCat(), { ref: st.ref, otherCats: [real, { id: 'o', nombre: 'Otra' }], state: st }).relaciones.length, 0);
  assert.equal(Object.keys(st.cats).length, 2, 'analizar no crea registros de otras categorías');
});
test('revisión: el rendimiento se atribuye a la categoría correcta aunque dos se llamen igual', () => {
  const rec = CI.emptyCat(), A = { id: 'a', nombre: 'Endocrinología', padre: 'Especialidades' }, B = { id: 'b', nombre: 'Endocrinología', padre: 'Medicamentos Generales' };
  rec.perf = CI.importPerf('Consulta,Página,Clics,Impresiones\nx,https://t.mx/especialidades/endocrinologia,5,100\ny,https://t.mx/medicamentos-generales/endocrinologia,7,200\nz,https://t.mx/insulinas-otra,1,10').rows;
  assert.equal(CI.performance(A, rec, { dupName: true }).clicks, 5); assert.equal(CI.performance(B, rec, { dupName: true }).clicks, 7);
  assert.equal(CI.performance({ id: 'c', nombre: 'Insulinas' }, rec).vacio, true, 'un nombre corto no coincide con otra URL parecida');
  const own = CI.emptyCat(); own.perf = [{ query: 'q', page: '', clicks: 3, impressions: 9, catId: 'c' }]; assert.equal(CI.performance({ id: 'c', nombre: 'Insulinas' }, own).clicks, 3); assert.equal(CI.performance({ id: 'd', nombre: 'Insulinas' }, own).vacio, true);
});
test('revisión: normalize tolera campos con tipos equivocados', () => {
  const n = CI.normalize({ cats: { x: { arch: null, kws: 'no', deliverables: { 'cat:a': { versions: null }, 'cat:b': { versions: [{ value: 'v' }, null] } }, perf: {}, audit: { score: 5 } } }, extraCats: 'x' });
  const r = n.cats.x; assert.deepEqual([r.arch, r.kws, r.perf], [[], [], []]); assert.equal(r.audit, null); assert.equal(Object.keys(r.deliverables).length, 1); assert.equal(CI.dashboard([{ id: 'x', nombre: 'X' }], n).rows.length, 1);
});

test('asignar: lo marcado a mano entra, lo quitado a mano sale aunque coincida por nombre, y la ficha no cambia', () => {
  const mk = (sku, cat) => ({ id: 'i' + sku, sku, cat: 'med', v: { marca: 'M' + sku, principio: 'metformina', categoria: cat } });
  const items = [mk('1', 'Endocrinología'), mk('2', 'Endocrinología'), mk('3', 'Otra'), mk('', 'Endocrinología')];
  const c = { id: 'e', nombre: 'Endocrinología' }, rec = CI.emptyCat(), snap = JSON.stringify(items);
  const skus = () => CI.analyze(c, rec, { items }).products.map(p => p.sku || 'sin SKU');
  assert.deepEqual(skus(), ['1', '2', 'sin SKU'], 'por nombre de categoría');
  CI.assign(rec, '3', true); CI.assign(rec, '2', false); assert.deepEqual(skus().sort(), ['1', '3', 'sin SKU']);
  CI.assign(rec, 'id:i', false); CI.assign(rec, '2', true); assert.deepEqual(skus().sort(), ['1', '2', '3'], 'un producto sin SKU se asigna y se quita por su id');
  CI.assign(rec, '3', false); assert.ok(!skus().includes('3')); assert.deepEqual(rec.products.filter(x => x === '3'), []);
  assert.equal(JSON.stringify(items), snap, 'las fichas no se modifican');
  assert.deepEqual(CI.normalize({ cats: { x: { products: ['a', 5], exclude: 'z' } } }).cats.x.exclude, []);
});

test('v48.2: un archivo de meses (≈100 mil filas) se compacta sin perder totales', () => {
  const lines = ['Fecha,Consulta,Página,Clics,Impresiones,CTR,Posición'];
  let imp = 0, clk = 0;
  for (let d = 0; d < 330; d++) for (let q = 0; q < 300; q++) { const i = 1 + ((d * 7 + q) % 50), c = i % 3 === 0 ? 1 : 0; imp += i; clk += c; lines.push(`2026-01-${String(1 + (d % 28)).padStart(2, '0')},consulta ${q},https://x.mx/p${q % 20},${c},${i},0,${1 + q % 30}`); }
  const r = CI.importPerf(lines.join('\n'));
  assert.equal(r.rows.length, 99000);
  const k = CI.compactPerf(r.rows, 30000);
  assert.ok(k.rows.length < 35000 && k.recortadas === 69000);
  assert.equal(k.rows.reduce((n, x) => n + x.impressions, 0), imp);
  assert.equal(k.rows.reduce((n, x) => n + x.clicks, 0), clk);
  assert.ok(k.rows.some(x => x.query === CI.OTRAS));
});

test('v48.3: el tablero ordena por impresiones en juego y asigna prioridad', () => {
  const st = CI.empty(), cats = [{ id: 'a', nombre: 'Insulinas' }, { id: 'b', nombre: 'Tiroides' }, { id: 'c', nombre: 'Vitaminas' }];
  const mk = (q, imp, clk, pos) => ({ query: q, page: '', clicks: clk, impressions: imp, ctr: null, position: pos, sessions: null, date: '2026-03-01', catId: 'a' });
  CI.get(st, 'a').perf = [mk('insulina glargina', 5000, 20, 6), mk('insulina precio', 300, 1, 15)];
  CI.get(st, 'b').perf = [mk('levotiroxina', 800, 40, 5)].map(r => ({ ...r, catId: 'b' }));
  CI.get(st, 'c');
  const d = CI.dashboard(cats, st);
  assert.deepEqual(d.rows.map(r => r.id), ['a', 'b', 'c']);
  assert.equal(d.rows[0].prioridad, 'alta'); assert.equal(d.rows[2].prioridad, '');
  assert.ok(d.rows[0].enJuego >= 5000);
});

test('v48.4: meta description con lo más consultado según Search Console y palabra principal del tema', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Insulinas', padre: 'Especialidades' }, rec = CI.get(st, 'x');
  rec.extra = [['Lantus', 'insulina glargina'], ['Tresiba', 'insulina degludec'], ['Humalog', 'insulina lispro']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Insulinas', fuente: 'tienda', disponibilidad: '', url: '' }));
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  const kw = (term, imp) => ({ term, fuente: 'Search Console (CSV importado)', impresiones: imp, clics: 1, intencion: 'transaccional', confianza: 'alta' });
  rec.kws = [kw('farmacia del ahorro', 90000), kw('lantus precio', 4000), kw('insulina glargina', 6000), kw('humalog', 1500)];
  const brief = CI.buildBrief(cat, rec, an);
  assert.equal(brief.principal, 'insulina glargina', 'la principal es del tema, no una consulta de marca ajena');
  const v = CI.generate(cat, rec, an, 'metaDescription', 'cat', 'FarmaX', []);
  const txt = CI.current(rec, 'cat', 'metaDescription').value;
  assert.match(txt, /^Insulinas dentro de Especialidades en FarmaX: Lantus, Humalog y insulina glargina\./);
  assert.match(txt, /dentro de Especialidades/); assert.ok(txt.length <= CI.LIM.metaDescription);
  assert.doesNotMatch(txt, /Tresiba/, 'lo que nadie busca no se destaca');
});

test('v48.5: la descripción larga enlaza productos y categorías solo con URLs del archivo de Search Console', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Insulinas', padre: 'Especialidades' }, rec = CI.get(st, 'x');
  const otras = [cat, { id: 'p', nombre: 'Diabetes', padre: '' }, { id: 'q', nombre: 'Tiroides', padre: '' }];
  rec.extra = [['Lantus', 'insulina glargina'], ['Tresiba', 'insulina degludec']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Insulinas', fuente: 'tienda', disponibilidad: '', url: '' }));
  const pg = (page, clicks, imp) => ({ query: 'q', page, clicks, impressions: imp, ctr: null, position: 5, sessions: null, date: '2026-03-01', catId: 'x' });
  rec.perf = [pg('https://t.mx/lantus-solostar?utm=1', 50, 900), pg('https://t.mx/lantus-solostar/', 10, 100), pg('https://t.mx/diabetes', 30, 500), pg('https://t.mx/tiroides', 5, 50), pg('https://t.mx/blog/que-es-la-insulina', 99, 999), pg('https://t.mx/insulinas', 40, 400)];
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: otras, state: st });
  const r = CI.internalLinks(cat, rec, an.products, otras);
  assert.deepEqual(r.productos.map(x => [x.nombre, x.url]), [['Lantus', 'https://t.mx/lantus-solostar']]);
  assert.deepEqual(r.categorias.map(x => x.nombre), ['Diabetes', 'Tiroides']);
  CI.generate(cat, rec, an, 'long', 'cat', 'FarmaX', { hermanas: otras });
  const h = CI.current(rec, 'cat', 'long').value;
  assert.match(h, /<h2>Productos más consultados de insulinas<\/h2>\s*<ul><li><a href="https:\/\/t\.mx\/lantus-solostar">Lantus<\/a>/);
  assert.match(h, /Categorías relacionadas/); assert.doesNotMatch(h, /href="[^"]*(blog|tresiba|insulinas)/);
  rec.perf = []; CI.generate(cat, rec, an, 'long', 'cat', 'FarmaX', { hermanas: otras });
  assert.doesNotMatch(CI.current(rec, 'cat', 'long').value, /Productos más consultados|Categorías relacionadas/, 'sin archivo no hay enlaces');
});

test('v48.6: las subcategorías se escriben a mano con su URL y salen como enlaces en la descripción larga', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Endocrinología', padre: 'Especialidades' }, rec = CI.get(st, 'x');
  assert.ok(CI.addSub(rec, cat, ' Insulinas ', 'https://t.mx/insulinas').sub);
  assert.ok(CI.addSub(rec, cat, 'Tiroides', '').sub);
  assert.ok(CI.addSub(rec, cat, 'Insulinas', '').error, 'no se repite');
  assert.ok(CI.addSub(rec, cat, 'Mala', 'ftp://x').error); assert.ok(CI.addSub(rec, cat, '', '').error);
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  CI.generateAll(cat, rec, an, 'FarmaX', { hermanas: [cat] });
  assert.deepEqual(Object.keys(rec.deliverables).filter(k => !k.startsWith('cat:')), [], 'sin productos asignados no se generan textos por subcategoría');
  const h = CI.current(rec, 'cat', 'long').value;
  assert.match(h, /<li><a href="https:\/\/t\.mx\/insulinas">Insulinas<\/a><\/li>/); assert.match(h, /<li>Tiroides<\/li>/);
  assert.equal(CI.removeSub(rec, 'sub-tiroides'), true); assert.equal(rec.arch.length, 1);
});

test('v48.7: descripción corta sin cantidades, larga con estructura SEO y preguntas con H3', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Insulinas', padre: 'Especialidades', incluye: 'insulinas y análogos para el manejo de la diabetes' }, rec = CI.get(st, 'x');
  rec.extra = [['Lantus', 'insulina glargina'], ['Tresiba', 'insulina degludec']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Insulinas', fuente: 'tienda', disponibilidad: '', url: '' }));
  CI.addSub(rec, cat, 'Insulinas basales', 'https://t.mx/basales');
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  CI.generateAll(cat, rec, an, 'FarmaX', { hermanas: [cat] });
  const sh = CI.current(rec, 'cat', 'short').value, lg = CI.current(rec, 'cat', 'long').value;
  assert.doesNotMatch(sh, /\d/, 'la corta no lleva cantidades'); assert.match(sh, /Lantus/);
  assert.match(lg, /^<p>Insulinas en FarmaX: insulinas y análogos para el manejo de la diabetes\./, 'abre con un párrafo con la palabra principal, sin H2 repetido');
  assert.match(lg, /<h2>Subcategorías de insulinas<\/h2>/); assert.match(lg, /<h2>Cómo elegir insulinas<\/h2>/);
  assert.doesNotMatch(lg, /Actualmente se muestran|\d+ producto/);
  const html = CI.faqHtml(CI.current(rec, 'cat', 'faq').value, 'Insulinas');
  assert.match(html, /^<h2>Preguntas frecuentes sobre insulinas<\/h2>\n<h3>/); assert.ok((html.match(/<h3>/g) || []).length >= 2);
  rec.deliverables['cat:faq'].versions[0].estado = 'aprobada';
  assert.match(CI.csvDeliverables(rec, { nombre: 'Insulinas' }), /<h3>/);
});

test('v48.8: meta title Categoría | Padre | Tienda, sin productos; descriptor para categorías padre', () => {
  const st = CI.empty(), rec = CI.get(st, 'x'), an = { products: [], marcas: [], principios: [] };
  const t = (cat, sc, tienda, h) => CI.generate(cat, rec, an, 'metaTitle', sc || 'cat', tienda, { hermanas: h || [] }).value;
  assert.equal(t({ id: 'x', nombre: 'Incretinas', padre: 'Endocrinología' }, 'cat', 'FarmaX'), 'Incretinas | Endocrinología | FarmaX');
  assert.equal(t({ id: 'x', nombre: 'Endocrinología', padre: '', descriptor: 'Alta especialidad' }, 'cat', 'Farmacias Especializadas'), 'Endocrinología | Alta especialidad | Farmacias Especializadas');
  assert.equal(t({ id: 'x', nombre: 'Endocrinología', padre: '' }, 'cat', 'FarmaX'), 'Endocrinología | FarmaX');
  const largo = t({ id: 'x', nombre: 'Medicamentos para enfermedades metabólicas', padre: 'Endocrinología' }, 'cat', 'Farmacias Especializadas');
  assert.ok(largo.length <= CI.LIM.metaTitle && largo.startsWith('Medicamentos para enfermedades metabólicas'));
  assert.doesNotMatch(t({ id: 'x', nombre: 'Insulinas', padre: 'Endocrinología' }, 'cat', 'FarmaX'), /Lantus|glargina/);
});
test('v48.8: la descripción corta y las preguntas arrancan con la categoría y usan lo más buscado', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Incretinas', padre: 'Endocrinología' }, rec = CI.get(st, 'x');
  rec.extra = [['Ozempic', 'semaglutida'], ['Mounjaro', 'tirzepatida']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Incretinas', fuente: 'tienda', disponibilidad: '', url: '' }));
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  rec.kws = [['mounjaro presentaciones', 900], ['ozempic precio', 400]].map(([term, imp]) => ({ term, fuente: 'Search Console (CSV importado)', impresiones: imp, clics: 1, intencion: 'transaccional', confianza: 'alta' }));
  CI.generateAll(cat, rec, an, 'FarmaX', { hermanas: [cat] });
  const sh = CI.current(rec, 'cat', 'short').value, md = CI.current(rec, 'cat', 'metaDescription').value, fq = CI.current(rec, 'cat', 'faq').value;
  assert.match(sh, /^Incretinas en FarmaX: encuentra Mounjaro y Ozempic\./); assert.match(md, /^Incretinas dentro de Endocrinología en FarmaX: Mounjaro y Ozempic\./);
  assert.match(fq[0].q, /^¿Qué productos de incretinas hay en FarmaX\?$/);
  assert.ok(fq.some(f => /Cuánto cuestan los productos de incretinas/.test(f.q)), 'sale del dato de precio en las consultas');
  assert.ok(!fq.some(f => /Cuánto cuesta Ozempic/.test(f.q)), 'no se generan preguntas por producto');
});

test('v48.9: lo que más se busca manda, aunque solo se haya importado el rendimiento y las marcas tengan varias palabras', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Endocrinología', padre: 'Alta Especialidad' }, rec = CI.get(st, 'x');
  rec.extra = [['Forteo Colter', 'teriparatida'], ['Ryzodeg FlexTouch', 'insulina degludec'], ['Wegovy', 'semaglutida'], ['Mounjaro', 'tirzepatida'], ['Saxenda', 'liraglutida']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Endocrinología', fuente: 'tienda', disponibilidad: '', url: '' }));
  const pg = (q, imp, clk) => ({ query: q, page: '', clicks: clk, impressions: imp, ctr: null, position: 5, sessions: null, date: '2026-03-01', catId: 'x' });
  rec.perf = [pg('mounjaro precio', 767015, 4706), pg('mounjaro 2.5 mg', 274923, 4634), pg('saxenda', 100188, 2598), pg('wegovy 0.25', 91407, 2494), pg('tirzepatida precio', 285082, 2229), pg('forteo', 40, 1)];
  assert.equal(rec.kws.length, 0, 'sin palabras clave importadas');
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  CI.generateAll(cat, rec, an, 'Farmacias Especializadas', { hermanas: [cat] });
  const md = CI.current(rec, 'cat', 'metaDescription').value, sh = CI.current(rec, 'cat', 'short').value, fq = CI.current(rec, 'cat', 'faq').value;
  assert.match(md, /: Mounjaro, Saxenda y Wegovy\. Consulta/, 'las marcas más buscadas, no la marca y su principio repetidos');
  assert.match(sh, /encuentra Mounjaro, Saxenda, Wegovy y Forteo Colter\./, 'Ryzodeg, que nadie busca, no entra a la corta');
  assert.doesNotMatch(sh, /Ryzodeg/); assert.ok(!fq.some(f => /degludec/i.test(f.q)), 'ni a las preguntas por principio activo');
  assert.match(fq[0].a, /^Endocrinología incluye Mounjaro, Saxenda, Wegovy, Forteo Colter/);
});

test('v48.10: las subcategorías del editor se reflejan sin perder lo ya generado', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Endocrinología', padre: '' }, rec = CI.get(st, 'x');
  assert.equal(CI.syncSubs(rec, cat, [{ nombre: 'Insulinas', url: 'https://t.mx/i' }, { nombre: 'Tiroides', url: '' }]), true);
  rec.arch[0].desc = 'texto propio';
  assert.equal(CI.syncSubs(rec, cat, [{ nombre: 'Insulinas', url: 'https://t.mx/i' }, { nombre: 'Tiroides', url: '' }]), false, 'sin cambios no reescribe');
  assert.equal(CI.syncSubs(rec, cat, [{ nombre: 'Insulinas', url: 'https://t.mx/nueva' }, { nombre: 'Insulinas', url: '' }]), true);
  assert.deepEqual(rec.arch.map(x => [x.nombre, x.url, x.desc]), [['Insulinas', 'https://t.mx/nueva', 'texto propio']], 'quita las que ya no están y no repite');
});

test('v48.11: palabras clave propias, apertura sin «Qué incluye» y resumen de lo cargado', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Insulinas', padre: 'Endocrinología' }, rec = CI.get(st, 'x');
  assert.equal(CI.syncKws(rec, cat, ['insulinas', ' medicamentos para la diabetes ', 'insulinas']), true);
  assert.equal(CI.syncKws(rec, cat, ['insulinas', 'medicamentos para la diabetes']), false);
  assert.deepEqual(rec.kws.map(k => [k.term, k.fuente, k.impresiones]), [['insulinas', 'ingresada por ti', null], ['medicamentos para la diabetes', 'ingresada por ti', null]], 'sin volumen inventado');
  rec.extra = [['Lantus', 'insulina glargina']].map(([m, p]) => ({ sku: '', nombre: m, marca: m, principio: p, categoria: 'Insulinas', fuente: 'tienda', disponibilidad: '', url: '' }));
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: [cat], state: st });
  const b = CI.buildBrief(cat, rec, an); assert.equal(b.principal, 'insulinas'); assert.ok(b.secundarias.includes('medicamentos para la diabetes'));
  CI.syncSubs(rec, cat, [{ nombre: 'Basales', url: '' }, { nombre: 'Rápidas', url: '' }]);
  CI.generate(cat, rec, an, 'long', 'cat', 'FarmaX', { hermanas: [cat] });
  assert.match(CI.current(rec, 'cat', 'long').value, /^<p>Insulinas en FarmaX: incluye basales y rápidas\./, 'sin «Qué incluye» se arma con las subcategorías');
  rec.perf = [['mounjaro precio', 'https://t.mx/a', '2026-01-02'], ['saxenda', 'https://t.mx/b', '2026-03-05']].map(([query, page, date]) => ({ query, page, clicks: 1, impressions: 10, ctr: 10, position: 5, sessions: null, date, catId: 'x' }));
  assert.deepEqual(CI.perfSummary(rec), { filas: 2, desde: '2026-01-02', hasta: '2026-03-05', consultas: 2, paginas: 2 });
});

test('v48.14: las páginas sin emparejar se asignan a mano y mandan sobre lo que se deduce de la URL', () => {
  const st = CI.empty(), cat = { id: 'x', nombre: 'Insulinas', padre: 'Especialidades' }, rec = CI.get(st, 'x');
  const otras = [cat, { id: 'p', nombre: 'Diabetes', padre: '' }];
  rec.extra = [{ sku: '', nombre: 'Lantus', marca: 'Lantus', principio: 'insulina glargina', categoria: 'Insulinas', fuente: 'tienda', disponibilidad: '', url: '' }];
  const pg = (page, clicks) => ({ query: 'q', page, clicks, impressions: clicks * 10, ctr: null, position: 5, sessions: null, date: '2026-03-01', catId: 'x' });
  rec.perf = [pg('https://t.mx/lantus-solostar', 50), pg('https://t.mx/p/10234', 40), pg('https://t.mx/c/77?x=1', 30), pg('https://t.mx/blog/otra', 20)];
  const an = CI.analyze(cat, rec, { items: [], csv: [], ref: [], otherCats: otras, state: st });
  let r = CI.internalLinks(cat, rec, an.products, otras);
  assert.deepEqual(r.paginas.map(g => [g.url, g.estado]), [['https://t.mx/p/10234', 'sin'], ['https://t.mx/c/77', 'sin'], ['https://t.mx/blog/otra', 'sin']]);
  assert.ok(CI.setPageLink(rec, 'https://t.mx/p/10234/?a=1', 'p:Lantus Solostar')); assert.ok(CI.setPageLink(rec, 'https://t.mx/c/77', 'c:Diabetes')); assert.ok(CI.setPageLink(rec, 'https://t.mx/blog/otra', 'i'));
  assert.equal(CI.setPageLink(rec, 'https://t.mx/z', 'p:'), false, 'sin nombre no se asigna');
  r = CI.internalLinks(cat, rec, an.products, otras);
  assert.deepEqual(r.productos.map(x => [x.nombre, x.url]), [['Lantus Solostar', 'https://t.mx/p/10234'], ['Lantus', 'https://t.mx/lantus-solostar']].sort((a, b) => 0));
  assert.deepEqual(r.categorias.map(x => [x.nombre, x.url]), [['Diabetes', 'https://t.mx/c/77']]);
  assert.deepEqual(r.paginas.map(g => g.estado), ['manual', 'manual', 'manual']);
  CI.generate(cat, rec, an, 'long', 'cat', 'FarmaX', { hermanas: otras });
  assert.match(CI.current(rec, 'cat', 'long').value, /<a href="https:\/\/t\.mx\/p\/10234">Lantus Solostar<\/a>/);
  assert.ok(CI.setPageLink(rec, 'https://t.mx/p/10234', '')); assert.equal(Object.keys(rec.links).length, 2, 'quitar la asignación la borra');
  assert.deepEqual(CI.normalize(JSON.parse(JSON.stringify({ ...st, cats: { x: { ...rec, links: { a: { t: 'zz' }, b: { t: 'c', n: 'Ok' } } } } }))).cats.x.links, { b: { t: 'c', n: 'Ok' } }, 'un respaldo viejo o dañado no rompe');
  assert.deepEqual(CI.normalize({ cats: { x: { perf: [] } } }).cats.x.links, {});
});

test('v48.15: avisa cuando los textos generados de dos categorías se parecen demasiado', () => {
  const st = CI.empty(), A = { id: 'a', nombre: 'Insulinas', padre: '' }, B = { id: 'b', nombre: 'Insulinas basales', padre: '' }, C = { id: 'c', nombre: 'Tiroides', padre: '' };
  const prod = (rec, ms) => { rec.extra = ms.map(([m, pr]) => ({ sku: '', nombre: m, marca: m, principio: pr, categoria: 'x', fuente: 'tienda', disponibilidad: '', url: '' })); };
  const ra = CI.get(st, 'a'), rb = CI.get(st, 'b'), rc = CI.get(st, 'c');
  prod(ra, [['Lantus', 'insulina glargina']]); prod(rb, [['Lantus', 'insulina glargina']]); prod(rc, [['Eutirox', 'levotiroxina']]);
  const otras = [A, B, C], gen = (c, r) => { const an = CI.analyze(c, r, { items: [], csv: [], ref: [], otherCats: otras, state: st }); CI.generate(c, r, an, 'long', 'cat', 'FarmaX', { hermanas: otras }); CI.generate(c, r, an, 'short', 'cat', 'FarmaX', { hermanas: otras }); return an; };
  gen(A, ra); gen(B, rb); gen(C, rc);
  const txt = id => { const r = st.cats[id]; return { id, nombre: otras.find(c => c.id === id).nombre, textos: { long: CI.current(r, 'cat', 'long').value, short: CI.current(r, 'cat', 'short').value } }; };
  assert.deepEqual(CI.similares(A, ra, [txt('c')]), [], 'categorías distintas no se marcan');
  const mismo = CI.similares(A, ra, [{ ...txt('b'), textos: { long: CI.current(ra, 'cat', 'long').value } }]);
  assert.equal(mismo.length, 1); assert.equal(mismo[0].texto, 'long'); assert.equal(mismo[0].s, 100);
  const au = CI.audit(A, ra, CI.analyze(A, ra, { items: [], csv: [], ref: [], otherCats: otras, state: st }), { otherTexts: [{ ...txt('b'), textos: { long: CI.current(ra, 'cat', 'long').value } }] });
  assert.ok(au.avisos.some(x => x.id === 'unico'));
  assert.deepEqual(CI.similares(A, ra, []), []);
});
