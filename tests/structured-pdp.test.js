'use strict';
/* Contrato de datos y auditoría de PDP (v48.18). HTML sintético: NO es una página real de Magento. */
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic.js');
const St = require('../js/structured.js');

const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const prod = (x = {}) => ({ '@context': 'https://schema.org', '@type': 'Product', name: 'Vitamina C 1 g Marca Ejemplo', sku: 'S1', description: 'Suplemento de vitamina C en cápsulas', ...x });
const page = (head, body = '<h1>Vitamina C 1 g Marca Ejemplo</h1><p>Suplemento de vitamina C en cápsulas</p><span>$129.00</span>') => `<html><head>${head}</head><body>${body}</body></html>`;
const ids = r => r.hallazgos.map(h => h.id);

test('propiedades: toda propiedad tiene responsable y fuente; precio, disponibilidad y GTIN no son de SmartCatalog', () => {
  assert.ok(St.PROPIEDADES.every(p => ['smartcatalog', 'magento', 'ninguno'].includes(p.responsable) && p.fuente));
  const resp = Object.fromEntries(St.PROPIEDADES.map(p => [p.prop, p.responsable]));
  for (const k of ['offers.price', 'offers.priceCurrency', 'offers.availability', 'sku', 'image', 'BreadcrumbList']) assert.equal(resp[k], 'magento', k);
  assert.equal(resp.gtin, 'ninguno'); assert.equal(resp.name, 'smartcatalog'); assert.equal(resp.description, 'smartcatalog');
});

test('contrato de datos: solo nombre, marca y descripción; sin lo comercial; respeta la confirmación de fuente', () => {
  const sup = { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', modo: 'Texto retenido ORIGINAL' };
  const c = St.contratoDatos({ cat: 'sup', v: sup, sku: 'S1' }, { keep: new Set(), metaCfg: F.defMeta() });
  assert.equal(c.ok, true); assert.deepEqual(Object.keys(c.datos), ['name', 'brand', 'description']);
  assert.doesNotMatch(JSON.stringify(c), /ORIGINAL/); assert.ok(c.noAporta.some(x => /offers/.test(x)) && c.noAporta.some(x => /gtin/.test(x)));
  assert.equal(St.contratoDatos({ cat: 'sup', v: { marca: 'X' } }).ok, false);
});

test('PDP: una página con un solo Product coherente no da errores', () => {
  const r = St.auditarPdp(page(ld(prod({ offers: { '@type': 'Offer', price: '129.00', priceCurrency: 'MXN', availability: 'https://schema.org/InStock' } }))), { sku: 'S1', marca: 'Marca Ejemplo' });
  assert.equal(r.ok, true); assert.equal(r.product, 1); assert.deepEqual(ids(r), []);
});

test('PDP: detecta Product duplicado (tema + extensión), también dentro de @graph', () => {
  const dos = St.auditarPdp(page(ld(prod()) + ld(prod({ name: 'Otro nombre' }))));
  assert.ok(ids(dos).includes('PDP-002')); assert.equal(dos.ok, false);
  const graph = St.auditarPdp(page(ld({ '@context': 'https://schema.org', '@graph': [prod(), prod(), { '@type': 'BreadcrumbList', itemListElement: [] }] })));
  assert.ok(ids(graph).includes('PDP-002')); assert.equal(graph.breadcrumb, 1);
});

test('PDP: detecta JSON-LD junto con microdatos, JSON inválido y página sin marcado', () => {
  const micro = St.auditarPdp(page(ld(prod()), '<div itemscope itemtype="http://schema.org/Product"><h1>Vitamina C 1 g Marca Ejemplo</h1></div>'));
  assert.ok(ids(micro).includes('PDP-004')); assert.equal(micro.ok, false);
  assert.ok(ids(St.auditarPdp(page('<script type="application/ld+json">{no es json</script>'))).includes('PDP-001'));
  assert.ok(ids(St.auditarPdp(page(''))).includes('PDP-006'));
  assert.ok(ids(St.auditarPdp('')).includes('PDP-006'));
});

test('PDP: detecta contradicciones con lo visible y con la ficha', () => {
  const r = St.auditarPdp(page(ld(prod({ name: 'Producto que no se ve', description: 'xyzabc qwerty asdfgh zxcvbn poiuyt', sku: 'ZZ', brand: { name: 'Otra marca' }, offers: { price: '999', availability: 'https://schema.org/Disponible' }, aggregateRating: { ratingValue: 5 }, gtin13: '1234567890123' }))), { sku: 'S1', marca: 'Marca Ejemplo' });
  for (const id of ['PDP-008', 'PDP-009', 'PDP-010', 'PDP-011', 'PDP-012', 'PDP-013', 'PDP-014', 'PDP-015', 'PDP-016']) assert.ok(ids(r).includes(id), id);
});

test('GTIN: valida el dígito verificador', () => {
  assert.equal(St.gtinValido('4006381333931'), true); assert.equal(St.gtinValido('4006381333932'), false); assert.equal(St.gtinValido('abc'), false); assert.equal(St.gtinValido('12345'), false);
});

test('el marcado de la auditoría no cambia la ficha ni el CSV (no se toca el contrato de 104 columnas)', () => {
  assert.equal(F.MAG_HEADER.length, 104);
  const fs = require('node:fs'), path = require('node:path');
  for (const f of ['logic.js', 'app.js']) assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), /auditarPdp|contratoDatos|FichasStructured/);
});
