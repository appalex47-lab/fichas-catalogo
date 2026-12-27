const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic');

const keep = new Set();
const meta = F.defMeta();
const med = { marca:'Marca, Demo', principio:'Principio activo', concentracion:'10 mg', forma:'Tableta', contenido:'20 tabletas', laboratorio:'Laboratorio', receta:'si' };

test('contrato Magento: coma separa columnas y los textos exportados no llevan comas internas', () => {
  const ex = F.magentoBatch([{sku:'SKU,001', cat:'med', v:med}], keep, meta, F.defExp());
  assert.equal(ex.contract.ok, true);
  const row = ex.rows[0];
  assert.equal(row.length, F.MAG_HEADER.length);
  const LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, desc = row[F.MAG_IDX.description];
  /* El HTML visible no lleva comas; los bloques JSON-LD las conservan para seguir siendo JSON válido. */
  row.forEach((v, i) => assert.equal(String(i === F.MAG_IDX.description ? v.replace(LD, '') : v).includes(','), false));
  assert.match(desc.replace(LD, ''), /;/);
  const bloques = [...desc.matchAll(LD)];
  assert.ok(bloques.length >= 1);
  bloques.forEach(b => assert.equal(typeof JSON.parse(b[1])['@type'], 'string'));
});

test('contrato Magento: los saltos de línea internos se normalizan', () => {
  const v = {...med, marca:'Marca\nDemo'};
  const ex = F.magentoBatch([{sku:'SKU2', cat:'med', v}], keep, meta, F.defExp());
  assert.equal(ex.contract.ok, true);
  for (const v of ex.rows[0]) assert.equal(/[\r\n]/.test(String(v)), false);
});

test('contrato Magento: valida exactamente 104 columnas', () => {
  const bad = {header:F.MAG_HEADER, rows:[new Array(F.MAG_HEADER.length-1).fill('')]};
  const r = F.validateMagentoExport(bad);
  assert.equal(r.ok, false);
  assert.match(r.errors[0], /104/);
});

test('contrato Magento: campos multivalor reservan |', () => {
  assert.equal(F.sanitizeMagentoCell('A,B,C', 'related_skus'), 'A|B|C');
  assert.equal(F.sanitizeMagentoCell('A,B,C', 'name'), 'A B C');
});


test('CSV Magento: al volver a parsearlo cada producto conserva 104 columnas', () => {
  const ex = F.magentoBatch([{sku:'SKU3', cat:'med', v:med}], keep, meta, F.defExp());
  const csv = F.batchCsv(ex);
  const parsed = F.parseCSV(csv);
  assert.equal(parsed.rows[0].length, 104);
  assert.equal(parsed.rows[1].length, 104);
});

test('contrato Magento (v48.17): columnas que el CSV llena y columnas que deja vacías; cambiarlas exige actualizar esta prueba y validar en Magento', () => {
  const m = { marca: 'Marca Ejemplo', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', categoria: 'Prueba' };
  const ex = F.magentoBatch([{ sku: 'PRUEBA-1', cat: 'med', v: m, img: 'a.jpg', ai: {} }], keep, meta, F.defExp());
  const llenas = ex.rows[0].map((v, i) => [F.MAG_HEADER[i], v]).filter(([, v]) => v !== '').map(([k]) => k);
  assert.deepEqual(llenas, ['sku', 'description', 'short_description', 'product_online', 'meta_title', 'meta_description', 'base_image', 'base_image_label', 'additional_attributes',
    'use_config_min_qty', 'use_config_min_sale_qty', 'use_config_max_sale_qty', 'use_config_notify_stock_qty', 'use_config_manage_stock']);
  for (const k of ['name', 'categories', 'price', 'qty', 'visibility', 'attribute_set_code', 'product_type', 'url_key', 'store_view_code']) assert.equal(ex.rows[0][F.MAG_IDX[k]], '', k + ' queda vacío');
  assert.match(ex.rows[0][F.MAG_IDX.additional_attributes], /^categoria_prod=/, 'el título optimizado viaja en additional_attributes');
});
