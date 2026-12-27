'use strict';
/* Matriz regulatoria y compatibilidad de fichas guardadas antes de la confirmación de fuente (v48.17). Datos sintéticos. */
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic.js');
const R = require('../js/regulatory.js');
const S = require('../js/seo.js');
const Bulk = require('../js/bulk.js');
const AI = require('../js/ai.js');

const keep = new Set(), meta = F.defMeta();
const cosBase = { marca: 'Marca Ejemplo', producto: 'Protector Ejemplo', tipo: 'Protector solar', atributo: 'Filtros UVA/UVB', contenido: 'Frasco 50 mL', fabricante: 'Laboratorio Ejemplo', fps: '50+', nivel: 'Muy alta' };
const cosViejo = { ...cosBase, modo: 'Aplicar sobre la piel limpia', precauciones: 'Evitar contacto con los ojos', beneficio: 'Protección solar' };
const supViejo = { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', modo: 'Tomar una cápsula al día', advertencias: 'Consulte a su médico' };
const medBase = { marca: 'Marca Ejemplo', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', indicaciones: 'Indicación de ejemplo', posologia: 'Una tableta cada 8 horas', contraindicaciones: 'Contraindicación de ejemplo' };
const pub = (cat, v) => F.computeFor(cat, v, keep, meta);
const todo = r => r.mg.html + ' ' + r.mc.text + ' ' + r.mg.faq.map(x => x.join(' ')).join(' ');
const clone = o => JSON.parse(JSON.stringify(o));

test('matriz: cada control tiene clase, riesgo, estado, versión, fecha y aprobador, y ninguno está validado', () => {
  const m = R.matrix();
  assert.ok(m.length >= 40); assert.equal(new Set(m.map(x => x.id)).size, m.length, 'ids únicos');
  for (const x of m) {
    assert.ok(R.CLASES[x.clase], x.id); assert.ok(R.ESTADOS[x.estado], x.id); assert.ok(['alto', 'medio', 'bajo'].includes(x.riesgo), x.id);
    assert.ok(x.version && x.revisado && x.origen && x.aplicadaEn, x.id); assert.equal(x.aprobador, null, 'nadie ha aprobado ' + x.id); assert.notEqual(x.estado, 'validada');
  }
  assert.equal(R.resumen().sinAprobar, m.length);
  assert.equal(R.pendientes().length, m.length);
});

test('matriz: lee las listas existentes de logic.js sin copiarlas', () => {
  const m = R.matrix();
  assert.equal(m.filter(x => /^REG-P-/.test(x.id)).length, F.RED.filter(r => r[2] === 'claim').length);
  assert.equal(m.filter(x => /^REG-C-/.test(x.id)).length, F.COS_CLAIM.length);
  assert.equal(m.filter(x => /^REG-M-/.test(x.id)).length, F.COS_MED.length);
  assert.equal(m.filter(x => /^REG-A-/.test(x.id)).length, F.AMBER.length);
  for (const id of Object.keys(F.FUENTE_KEYS)) assert.ok(m.some(x => x.id === 'REG-F-' + id), id);
  assert.ok(m.some(x => x.id === 'REG-F-001' && x.categorias.includes('med')));
  assert.ok(m.filter(x => x.estado === 'propuesta').every(x => x.clase === 'revision' && /no bloquea/i.test(x.restriccion)));
  assert.equal(R.entriesFor('cos').some(x => /^REG-C-/.test(x.id)), true); assert.equal(R.entriesFor('sup').some(x => /^REG-C-/.test(x.id)), false);
});

test('perfil regulatorio: sale de datos capturados, no de la IA', () => {
  assert.equal(R.perfilOf('med', { receta: 'si' }), 'med-receta'); assert.equal(R.perfilOf('med', { receta: 'no', otc: 'si' }), 'med-otc');
  assert.equal(R.perfilOf('med', { receta: 'no' }), 'med-sin-clasificar'); assert.equal(R.perfilOf('sup', {}), 'sup'); assert.equal(R.perfilOf('zzz', {}), '');
  for (const k of ['otc', 'empaque', 'receta']) { assert.ok(!AI.AI_EXTRACT || !AI.AI_EXTRACT.includes(k)); assert.ok(!AI.AI_SUGGEST || !AI.AI_SUGGEST.includes(k)); }
});

test('ficha antigua: el texto guardado se conserva, no se publica y se avisa que está pendiente', () => {
  const guardada = clone(cosViejo), antes = JSON.stringify(guardada);
  const r = pub('cos', guardada);
  assert.equal(JSON.stringify(guardada), antes, 'computeFor no modifica la ficha guardada');
  assert.doesNotMatch(todo(r), /Aplicar sobre la piel limpia|Evitar contacto con los ojos/);
  assert.equal(r.mg.fuente, 'pendiente'); assert.deepEqual(r.mg.retenidos.map(x => x.key).sort(), ['beneficio', 'modo', 'precauciones']);
  assert.match(r.mg.html, /FPS|50\+/, 'los datos objetivos siguen saliendo');
  const f = F.fuenteEstado(F.CATS.cos, guardada); assert.equal(f.estado, 'pendiente'); assert.equal(f.publica, false);
  assert.equal(guardada.empaque, undefined, 'la ausencia de confirmación nunca se convierte en aprobación implícita');
});

test('ficha antigua: la confirmación la da una persona y publica; rechazar es otro estado', () => {
  assert.match(todo(pub('cos', { ...cosViejo, empaque: 'si' })), /Aplicar sobre la piel limpia/);
  const no = pub('cos', { ...cosViejo, empaque: 'no' }); assert.equal(no.mg.fuente, 'rechazado'); assert.doesNotMatch(todo(no), /Aplicar sobre la piel limpia/);
  assert.equal(pub('cos', { ...cosViejo, empaque: 'si' }).mg.fuente, 'confirmado');
  assert.equal(pub('cos', cosBase).mg.fuente, 'sin_texto', 'una ficha sin esos textos no necesita confirmación');
});

test('ficha nueva, con modo de uso, con advertencias e incompleta', () => {
  assert.equal(pub('sup', { marca: 'X', componente: 'Vitamina C' }).mg.fuente, 'sin_texto');
  const sup = pub('sup', supViejo); assert.match(sup.mg.html, /Fabricante Ejemplo|Cápsulas/); assert.doesNotMatch(todo(sup), /Tomar una cápsula al día|Consulte a su médico/);
  assert.equal(sup.mg.retenidos.length, 2); assert.doesNotMatch(sup.mg.omitted.join(' '), /Modo de consumo|Advertencias/, 'retenido no se mezcla con falta de datos');
  const conf = pub('sup', { ...supViejo, empaque: 'si' }); assert.match(todo(conf), /Tomar una cápsula al día/); assert.match(todo(conf), /Consulte a su médico/);
  assert.equal(pub('sup', { marca: 'X', modo: 'Tomar', empaque: 'si' }).mg.blocked !== null, true, 'incompleta: sigue bloqueada por sus datos vitales');
});

test('medicamentos: receta, OTC y sin clasificar', () => {
  const sinClasificar = pub('med', medBase); assert.equal(sinClasificar.mg.fuente, 'pendiente'); assert.doesNotMatch(todo(sinClasificar), /Indicación de ejemplo|Una tableta cada 8 horas/);
  assert.match(todo(sinClasificar), /Contraindicación de ejemplo/, 'la seguridad no depende de la confirmación');
  const rx = pub('med', { ...medBase, receta: 'si' }); assert.doesNotMatch(todo(rx), /Indicación de ejemplo/); assert.match(rx.mg.html, /receta/i);
  const otc = pub('med', { ...medBase, otc: 'si' }); assert.match(todo(otc), /Indicación de ejemplo/); assert.match(todo(otc), /Una tableta cada 8 horas/); assert.equal(otc.mg.fuente, 'confirmado');
  assert.equal(R.perfilOf('med', { ...medBase, otc: 'si' }), 'med-otc');
});

test('REG-001 y REG-002 se evalúan en la ficha y no cambian la puntuación', () => {
  const item = { sku: 'S1', cat: 'cos', v: cosViejo, img: 'https://t.mx/a.jpg', ai: {} };
  const rule = (e, id) => e.content.rules.find(x => x.id === id);
  const e0 = S.evaluate(item, { keep, metaCfg: meta }), e1 = S.evaluate({ ...item, v: { ...cosViejo, empaque: 'si' } }, { keep, metaCfg: meta });
  assert.equal(rule(e0, 'REG-001').estado, 'pendiente'); assert.match(rule(e0, 'REG-001').resultado, /Modo de uso/); assert.equal(rule(e1, 'REG-001').estado, 'cumple');
  for (const id of ['REG-001', 'REG-002']) { assert.equal(rule(e0, id).posibles, 0, id + ' pesa 0'); assert.equal(rule(e0, id).perdidos, 0); }
  const sup = S.evaluate({ sku: 'S2', cat: 'sup', v: { ...supViejo, empaque: 'si', modo: 'Ayuda a prevenir resfriados' }, img: 'https://t.mx/a.jpg', ai: {} }, { keep, metaCfg: meta });
  assert.notEqual(rule(sup, 'REG-002').estado, 'cumple'); assert.match(rule(sup, 'REG-002').resultado, /REG-R-003/);
  assert.equal(rule(S.evaluate({ sku: 'S3', cat: 'dis', v: { marca: 'X', modelo: 'M', tipo: 'Baumanómetro', tecnologia: 'Digital', fabricante: 'X', uso: 'Medición' }, img: 'https://t.mx/a.jpg', ai: {} }, { keep, metaCfg: meta }), 'REG-001').estado, 'no_aplica');
});

test('exportación CSV: lo pendiente no sale, se cuenta y el dato guardado no cambia; el contrato no cambia', () => {
  const items = [{ sku: 'A1', cat: 'cos', v: clone(cosViejo), ai: {} }, { sku: 'A2', cat: 'cos', v: { ...cosViejo, empaque: 'si' }, ai: {} }, { sku: 'A3', cat: 'cos', v: clone(cosBase), ai: {} }];
  const antes = JSON.stringify(items), ex = F.magentoBatch(items, keep, meta, F.defExp());
  assert.equal(JSON.stringify(items), antes); assert.equal(ex.contract.ok, true); assert.equal(ex.rows.length, 3); assert.equal(ex.rows[0].length, F.MAG_HEADER.length);
  assert.equal(ex.excluded.sinFuente, 1, 'solo A1 va con textos retenidos');
  const d = i => ex.rows[i][F.MAG_IDX.description];
  assert.doesNotMatch(d(0), /Aplicar sobre la piel limpia/); assert.match(d(1), /Aplicar sobre la piel limpia/);
});

test('contenido sugerido por la IA sin confirmar no se exporta, aunque la fuente esté confirmada', () => {
  const ex = F.magentoBatch([{ sku: 'B1', cat: 'cos', v: { ...cosViejo, empaque: 'si' }, ai: { modo: 'sugerido' } }], keep, meta, F.defExp());
  assert.equal(ex.rows.length, 0); assert.equal(ex.excluded.ia, 1);
});

test('cambios masivos: confirmar la fuente es una acción humana explícita, reversible, y un archivo no la cambia', () => {
  const items = [{ id: '1', sku: 'A1', cat: 'cos', v: clone(cosViejo) }, { id: '2', sku: 'A2', cat: 'med', v: clone(medBase) }];
  const p = Bulk.preview(items, ['1', '2'], 'empaque', 'si', F.CATS);
  assert.equal(p.find(x => x.id === '1').field, 'empaque'); assert.equal(p.find(x => x.id === '2').na, true, 'en medicamentos no aplica empaque');
  assert.equal(Bulk.byKey('empaque').reg, true); assert.equal(Bulk.byKey('otc').reg, true);
  const u = Bulk.apply(items, ['1', '2'], 'empaque', 'si', F.CATS); assert.equal(items[0].v.empaque, 'si'); assert.equal(items[1].v.empaque, undefined);
  Bulk.undo(items, u); assert.equal(items[0].v.empaque, undefined);
  const o = Bulk.apply(items, ['2'], 'otc', 'si', F.CATS); assert.equal(items[1].v.otc, 'si'); assert.equal(Bulk.show(Bulk.byKey('otc'), 'si'), 'Sí, es OTC'); Bulk.undo(items, o);
  assert.ok(Bulk.PROTECTED.includes('otc') && Bulk.PROTECTED.includes('empaque'));
  const m = Bulk.mergeUpdate({ ...cosViejo, empaque: 'no' }, { empaque: 'si' }, 'actualizar'); assert.equal(m.v.empaque, 'no', 'un archivo no cambia una confirmación existente');
});
