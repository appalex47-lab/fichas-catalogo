'use strict';
/* Cobertura AEO y datos estructurados (v48.17). Datos sintéticos. */
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic.js');
const C = require('../js/coverage.js');
const St = require('../js/structured.js');

const keep = new Set(), meta = F.defMeta();
const estado = (r, id) => r.preguntas.find(p => p.id === id).estado;
const med = { marca: 'Marca Ejemplo', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', indicaciones: 'Indicación de ejemplo', posologia: 'Una tableta cada 8 horas' };
const sup = { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', composicion: 'Vitamina C 1 g', modo: 'Tomar una cápsula al día', nutrimental: '# Nutriente | Por cápsula\nVitamina C | 80 mg\nZinc | 5 mg' };

test('cobertura: hay catálogo para las 7 categorías y no cambia los datos', () => {
  assert.deepEqual(Object.keys(C.CATALOGO).sort(), Object.keys(F.CATS).sort());
  const v = JSON.parse(JSON.stringify(sup)), antes = JSON.stringify(v); C.coverage('sup', v); assert.equal(JSON.stringify(v), antes);
  for (const id of Object.keys(F.CATS)) { const r = C.coverage(id, {}); assert.ok(r && r.preguntas.length >= 8); assert.ok(r.preguntas.every(p => C.ESTADOS[p.estado])); }
  assert.equal(C.coverage('zzz', {}), null);
});

test('cobertura: separa respondidas, sin respuesta, retenidas y no publicables, con el dato que falta', () => {
  const r = C.coverage('sup', sup);
  assert.equal(estado(r, 'sup-comp'), 'respondida'); assert.equal(estado(r, 'sup-vit'), 'respondida'); assert.equal(estado(r, 'sup-pres'), 'respondida');
  assert.equal(estado(r, 'sup-modo'), 'retenida', 'hay texto guardado, falta confirmar la fuente'); assert.equal(r.fuente, 'pendiente');
  assert.equal(estado(r, 'sup-prot'), 'no_publicable', 'la tabla no declara proteína: no se pregunta y no penaliza');
  const alerg = r.preguntas.find(p => p.id === 'sup-alerg'); assert.equal(alerg.estado, 'sin_respuesta'); assert.deepEqual(alerg.faltan, ['Alérgenos']);
  const conf = C.coverage('sup', { ...sup, empaque: 'si' }); assert.equal(estado(conf, 'sup-modo'), 'respondida'); assert.equal(conf.fuente, 'confirmado');
});

test('cobertura: medicamentos de receta o sin OTC no se penalizan por lo que no deben publicar', () => {
  const sinOtc = C.coverage('med', { ...med, receta: 'si' });
  assert.equal(estado(sinOtc, 'med-indic'), 'retenida'); assert.equal(estado(sinOtc, 'med-uso'), 'retenida');
  const vacio = C.coverage('med', { ...med, receta: 'si', indicaciones: '', posologia: '' });
  assert.equal(estado(vacio, 'med-indic'), 'no_publicable'); assert.equal(estado(vacio, 'med-uso'), 'no_publicable');
  assert.ok(vacio.resumen.noPublicables >= 2); assert.ok(vacio.resumen.cobertura > 0);
  const otc = C.coverage('med', { ...med, otc: 'si' }); assert.equal(estado(otc, 'med-indic'), 'respondida'); assert.equal(estado(otc, 'med-uso'), 'respondida');
  assert.equal(C.coverage('med', med).perfil, 'med-sin-clasificar'); assert.equal(C.coverage('med', { ...med, otc: 'si' }).perfil, 'med-otc');
});

test('cobertura: no usa cuota de preguntas y una ficha vacía no inventa respuestas', () => {
  const r = C.coverage('cos', {});
  assert.equal(r.resumen.respondidas, 1, 'solo la respuesta de plantilla (no es un medicamento)'); assert.ok(r.resumen.sinRespuesta >= 5);
  assert.ok(r.preguntas.filter(p => p.estado === 'sin_respuesta').every(p => p.faltan.length));
  const full = C.coverage('cos', { marca: 'M', producto: 'P', tipo: 'Crema', atributo: 'Ceramidas', contenido: 'Frasco 50 mL', fabricante: 'L', inci: 'AQUA', piel: 'Piel seca', modo: 'Aplicar', precauciones: 'Evitar ojos', empaque: 'si' });
  assert.ok(full.resumen.cobertura > r.resumen.cobertura); assert.equal(estado(full, 'cos-fps'), 'no_publicable', 'sin FPS no se pregunta');
});

test('JSON-LD Product: solo lo que la herramienta sabe; sin precio, disponibilidad ni GTIN', () => {
  const item = { cat: 'sup', v: { ...sup, empaque: 'si' }, sku: 'SKU-1', img: 'https://t.mx/a.jpg' };
  const r = St.productJsonLd(item, { keep, metaCfg: meta });
  assert.equal(r.ok, true); const j = r.jsonld;
  assert.equal(j['@type'], 'Product'); assert.equal(j.sku, 'SKU-1'); assert.equal(j.brand.name, 'Marca Ejemplo'); assert.equal(j.image, 'https://t.mx/a.jpg'); assert.ok(j.name && j.description);
  assert.equal(j.offers, undefined); assert.equal(j.gtin, undefined); assert.equal(j.aggregateRating, undefined);
  assert.ok(r.omitidos.some(x => /^offers/.test(x)) && r.omitidos.some(x => /^gtin/.test(x)));
  assert.doesNotThrow(() => JSON.parse(JSON.stringify(j)));
  assert.deepEqual(St.contradicciones(j, F.computeFor('sup', item.v, keep, meta)), []);
});

test('JSON-LD: no publica texto retenido, no usa rutas de imagen incompletas y no inventa', () => {
  const r = St.productJsonLd({ cat: 'sup', v: sup, sku: 'S', img: 'foto.jpg' }, { keep, metaCfg: meta });
  assert.doesNotMatch(JSON.stringify(r.jsonld), /Tomar una cápsula al día/, 'lo no confirmado no sale en el marcado');
  assert.equal(r.jsonld.image, undefined); assert.ok(r.omitidos.some(x => /^image/.test(x)));
  assert.equal(St.productJsonLd({ cat: 'sup', v: { marca: 'X' }, sku: 'S' }).ok, false, 'ficha bloqueada: sin marcado');
  assert.equal(St.productJsonLd({ cat: 'zzz', v: {} }).ok, false);
  assert.equal(St.productJsonLd({ cat: 'sup', v: sup }, { keep, metaCfg: meta }).jsonld.sku, undefined, 'sin SKU no se inventa');
  assert.equal(St.contradicciones({ brand: { name: 'Otra' }, description: 'x', offers: {} }, F.computeFor('sup', sup, keep, meta)).length, 3);
});

test('JSON-LD BreadcrumbList: solo con una ruta verificada', () => {
  assert.equal(St.breadcrumbJsonLd([]).ok, false); assert.equal(St.breadcrumbJsonLd([{ nombre: 'Inicio', url: '/' }]).ok, false);
  const b = St.breadcrumbJsonLd([{ nombre: 'Inicio', url: 'https://t.mx/' }, { nombre: 'Vitaminas', url: 'https://t.mx/vitaminas' }]);
  assert.equal(b.ok, true); assert.deepEqual(b.jsonld.itemListElement.map(x => [x.position, x.name]), [[1, 'Inicio'], [2, 'Vitaminas']]);
});
