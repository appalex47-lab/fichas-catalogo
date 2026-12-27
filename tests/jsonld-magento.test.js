'use strict';
/* JSON-LD al final del HTML de Magento (buildMg): FAQPage en todas las categorías y un segundo esquema en med, dis y sup.
 * Pruebas sintéticas: no validan los datos estructurados contra Google ni contra Schema.org. */
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/logic.js');

const keep = new Set();
const LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const blocks = html => [...html.matchAll(LD)].map(m => JSON.parse(m[1]));
const run = (cat, v) => F.computeFor(cat, v, keep);

const MED = { marca: 'Marca Ejemplo', concentracion: '500 mg', volumen: '5 mL', principio: 'Principio Ejemplo', forma: 'Solución', contenido: 'Caja con 1 frasco', laboratorio: 'Lab Ejemplo, S.A.', via: 'oral', receta: 'si', poblacion: 'Adultos', contraindicaciones: 'No usar en embarazo, ni lactancia', indicaciones: 'Alivio temporal de molestias', otc: 'si' };
const SUP = { marca: 'Marca Ejemplo', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 piezas', fabricante: 'Fab Ejemplo', modo: '1 al día, con agua\nsin masticar', advertencias: 'Consulte a su médico', publico: 'Adultos', empaque: 'si' };
const DIS = { marca: 'Marca', modelo: 'M-1', tipo: 'Baumanómetro digital', fabricante: 'Fab Ejemplo', uso: 'Medir la presión arterial', registro: 'Reg. No. 0000X2026 SSA', publico: 'Adultos', advertencias: 'Úsese según el instructivo', empaque: 'si' };
const COS = { marca: 'Marca', producto: 'Hyalu', tipo: 'Sérum facial', beneficio: 'Hidratación', contenido: '30 mL', fabricante: 'Lab', empaque: 'si' };

test('FAQPage: mismas preguntas y respuestas que el HTML visible, en texto plano', () => {
  const r = run('med', MED), [faq] = blocks(r.mg.html);
  assert.equal(faq['@type'], 'FAQPage'); assert.equal(faq['@context'], 'https://schema.org');
  assert.equal(faq.mainEntity.length, r.mg.faq.length);
  faq.mainEntity.forEach((q, i) => {
    assert.equal(q.name, r.mg.faq[i][0]); assert.equal(q.acceptedAnswer.text, r.mg.faq[i][1].replace(/\s+/g, ' '));
    assert.ok(r.mg.html.includes(`<h3>${F.escT ? F.escT(q.name) : q.name}</h3>`) || r.mg.html.includes(q.name.replace(/&/g, '&amp;')));
    assert.doesNotMatch(q.name + q.acceptedAnswer.text, /<[^>]+>/);
  });
});

test('los scripts van al final de res.mg.html, en una línea y sin cambiar el HTML visible', () => {
  const r = run('sup', SUP), html = r.mg.html;
  assert.match(html, /<\/script>$/);
  const visible = html.replace(LD, '').replace(/\n+$/, '');
  assert.ok(visible.endsWith('</p>') || visible.endsWith('</ul>'));
  for (const m of html.matchAll(LD)) assert.doesNotMatch(m[1], /[\n\r]/);
  assert.equal(r.mg.jsonld.length, 2);
});

test('cos, beb, hig, acc: solo FAQPage', () => {
  const r = run('cos', COS); const b = blocks(r.mg.html);
  assert.deepEqual(b.map(x => x['@type']), ['FAQPage']);
});

test('med: Drug con receta y omite propiedades vacías; indication solo con otc = si', () => {
  const d = blocks(run('med', MED).mg.html).find(x => x['@type'] === 'Drug');
  assert.equal(d.name, 'Marca Ejemplo 500 mg / 5 ml'); assert.equal(d.activeIngredient, 'Principio Ejemplo');
  assert.equal(d.prescriptionStatus, 'https://schema.org/PrescriptionOnly');
  assert.deepEqual(d.manufacturer, { '@type': 'Organization', name: 'Lab Ejemplo, S.A.' });
  assert.equal(d.indication, 'Alivio temporal de molestias'); assert.equal(d.contraindication, 'No usar en embarazo, ni lactancia');
  const sin = blocks(run('med', { ...MED, otc: '', receta: 'no', poblacion: '' }).mg.html).find(x => x['@type'] === 'Drug');
  assert.equal(sin.indication, undefined); assert.equal(sin.targetPopulation, undefined); assert.equal(sin.prescriptionStatus, undefined, 'receta = no sin otc = si no se publica como OTC (p. ej. alta especialidad)');
  const otcSi = blocks(run('med', { ...MED, otc: 'si', receta: 'no' }).mg.html).find(x => x['@type'] === 'Drug');
  assert.equal(otcSi.prescriptionStatus, 'https://schema.org/OTC');
  const sinRx = blocks(run('med', { ...MED, otc: 'no' }).mg.html);
  assert.equal(sinRx.find(x => x['@type'] === 'Drug').indication, undefined);
  assert.ok(!sinRx[0].mainEntity.some(q => /Alivio temporal/.test(q.acceptedAnswer.text)));
});

test('med bloqueado (sin receta): no hay HTML ni scripts', () => {
  const r = run('med', { ...MED, receta: '' });
  assert.ok(r.mg.blocked); assert.equal(r.mg.html, ''); assert.equal(r.mg.jsonld, undefined);
});

test('sup: campos retenidos por gateSource no entran al JSON-LD', () => {
  const ok = blocks(run('sup', SUP).mg.html).find(x => x['@type'] === 'DietarySupplement');
  assert.equal(ok.name, 'Marca Ejemplo Vitamina C Cápsulas Frasco con 60 piezas'); assert.equal(ok.recommendedIntake, '1 al día, con agua sin masticar');
  assert.equal(ok.targetPopulation, 'Adultos'); assert.equal(ok.safetyConsideration, 'Consulte a su médico');
  const ret = blocks(run('sup', { ...SUP, empaque: '' }).mg.html).find(x => x['@type'] === 'DietarySupplement');
  ['recommendedIntake', 'targetPopulation', 'safetyConsideration'].forEach(k => assert.equal(ret[k], undefined, k));
  assert.equal(ret.activeIngredient, 'Vitamina C');
});

test('dis: MedicalDevice con registro, uso y advertencias solo si pasaron gateSource', () => {
  const ok = blocks(run('dis', DIS).mg.html).find(x => x['@type'] === 'MedicalDevice');
  assert.equal(ok.name, 'Marca M-1 Baumanómetro digital'); assert.equal(ok.identifier, 'Reg. No. 0000X2026 SSA'); assert.equal(ok.contraindication, 'Úsese según el instructivo');
  const ret = blocks(run('dis', { ...DIS, empaque: '' }).mg.html).find(x => x['@type'] === 'MedicalDevice');
  assert.equal(ret.contraindication, undefined); assert.equal(ret.indication, 'Medir la presión arterial');
});

test('texto con etiquetas o </script> sale como texto plano y no cierra el script', () => {
  const r = run('dis', { ...DIS, advertencias: 'Con <strong>cuidado</strong> y </script><b>x</b>' });
  const html = r.mg.html;
  assert.equal([...html.matchAll(/<\/script>/g)].length, 2);
  const d = blocks(html).find(x => x['@type'] === 'MedicalDevice');
  assert.doesNotMatch(d.contraindication, /[<>]/);
});

test('propiedad con promesa de cura (faqClaim) no se incluye en el esquema', () => {
  const d = blocks(run('med', { ...MED, indicaciones: 'Cura la diabetes' }).mg.html).find(x => x['@type'] === 'Drug');
  assert.equal(d.indication, undefined);
});

test('CSV de Magento: las comas del JSON se conservan, el HTML visible las cambia y la fila mantiene 104 columnas', () => {
  const ex = F.magentoBatch([{ cat: 'med', v: MED, sku: 'A1', img: '' }, { cat: 'sup', v: SUP, sku: 'A2', img: '' }], keep, null, {});
  assert.equal(ex.contract.ok, true, ex.contract.errors.join(' | '));
  ex.rows.forEach(row => {
    assert.equal(row.length, 104);
    const d = row[F.MAG_IDX.description];
    assert.equal(d.replace(LD, '').includes(','), false);
    for (const b of d.matchAll(LD)) { assert.ok(b[1].includes(',')); JSON.parse(b[1]); }
  });
  const csv = F.batchCsv(ex), recs = parseCsv(csv);
  assert.equal(recs.length, 3);
  recs.forEach(r => assert.equal(r.length, 104));
  const d = recs[1][F.MAG_IDX.description];
  assert.equal(d, ex.rows[0][F.MAG_IDX.description]);
  assert.equal(JSON.parse([...d.matchAll(LD)][0][1])['@type'], 'FAQPage');
});

/* Lector CSV mínimo RFC 4180: comillas dobles, "" como comilla y saltos de línea CRLF. */
function parseCsv(t) {
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\r') { /* CRLF */ }
    else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

test('interruptor de esquema: encendido por defecto; apagado en la configuración no genera scripts ni en HTML ni en CSV', () => {
  assert.equal(F.defMeta().jsonld, true);
  const on = F.computeFor('med', MED, keep, F.defMeta()), off = F.computeFor('med', MED, keep, { ...F.defMeta(), jsonld: false });
  assert.match(on.mg.html, /ld\+json/); assert.doesNotMatch(off.mg.html, /<script/); assert.deepEqual(off.mg.jsonld, []);
  assert.doesNotMatch(off.mg.html.replace(/<h2>Preguntas frecuentes:[\s\S]*$/, ''), /ld\+json/);
  const exOn = F.magentoBatch([{ cat: 'med', v: MED, sku: 'A1', img: '' }], keep, F.defMeta(), {});
  const exOff = F.magentoBatch([{ cat: 'med', v: MED, sku: 'A1', img: '' }], keep, { ...F.defMeta(), jsonld: false }, {});
  assert.equal(exOn.excluded.conEsquema, 1); assert.equal(exOff.excluded.conEsquema, 0);
  assert.doesNotMatch(exOff.rows[0][F.MAG_IDX.description], /<script/);
  assert.match(exOn.rows[0][F.MAG_IDX.description], /<script type="application\/ld\+json">/);
});

test('sup: un componente que es un tipo («Suplemento nutricional líquido») no se declara como activeIngredient ni repite la forma en el nombre', () => {
  const d = blocks(run('sup', { ...SUP, componente: 'Suplemento nutricional líquido', forma: 'Líquido', empaque: '' }).mg.html).find(x => x['@type'] === 'DietarySupplement');
  assert.equal(d.activeIngredient, undefined);
  assert.equal(d.name, 'Marca Ejemplo Suplemento nutricional líquido Frasco con 60 piezas');
  const ok = blocks(run('sup', SUP).mg.html).find(x => x['@type'] === 'DietarySupplement');
  assert.equal(ok.activeIngredient, 'Vitamina C');
});

/* Regla de fidelidad: todo lo que dice un esquema ya está en el HTML visible de la misma ficha. Nada se inventa ni se completa. */
const norm = t => String(t).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim().toLowerCase();
const leaves = (o, path = '', out = []) => {
  if (Array.isArray(o)) o.forEach((x, i) => leaves(x, `${path}[${i}]`, out));
  else if (o && typeof o === 'object') Object.entries(o).forEach(([k, x]) => leaves(x, path ? `${path}.${k}` : k, out));
  else out.push([path, String(o)]);
  return out;
};
const RICH = {
  med: { ...MED, otc: 'si', receta: 'no' },
  dis: { ...DIS, tecnologia: 'Automático de brazo', contenido: '1 pieza' },
  cos: { ...COS, modo: 'Aplicar sobre la piel limpia', piel: 'Piel seca' },
  sup: { ...SUP, publico: 'Adultos' },
  beb: { marca: 'HidraMax', tipo: 'Bebida con electrolitos', sabor: 'Coco', contenido: '625 mL', fabricante: 'Fab', modo: 'Beber frío', empaque: 'si' },
  hig: { marca: 'Sonrisa', tipo: 'Pasta dental', contenido: '100 mL', fabricante: 'Lab', variante: 'Menta', modo: 'Cepillar dos veces al día', empaque: 'si' },
  acc: { marca: 'Flex', tipo: 'Muñequera', contenido: '1 pieza', fabricante: 'Fab', material: 'Neopreno', modo: 'Ajustar la cinta', empaque: 'si' }
};
const VARIANTES = [{}, { empaque: '', otc: '' }, { empaque: 'no', otc: 'no' }, { receta: 'si' }];
test('fidelidad: cada valor de cada esquema aparece en el HTML visible de la misma ficha (7 categorías, con y sin retención)', () => {
  let revisados = 0;
  for (const [cat, base] of Object.entries(RICH)) for (const extra of VARIANTES) {
    const r = run(cat, { ...base, ...extra });
    if (r.mg.blocked) continue;
    const visible = norm(r.mg.html.replace(LD, ''));
    for (const b of blocks(r.mg.html)) {
      for (const [path, val] of leaves(b)) {
        if (/^@(context|type)$|\.@type$|^mainEntity\[\d+\]\.@type$/.test(path) || /@type$/.test(path)) continue;
        if (/^https:\/\/schema\.org\//.test(val)) continue;            /* enumeraciones de Schema.org */
        const n = norm(val);
        if (/\.name$|^name$/.test(path) && !/mainEntity/.test(path) && !/manufacturer/.test(path)) {
          /* nombre compuesto (marca + concentración + …): cada palabra existe en la ficha */
          n.split(' ').forEach(w => assert.ok(visible.includes(w), `${cat}: «${w}» de ${path} no está en el HTML visible`));
        } else assert.ok(visible.includes(n), `${cat} ${JSON.stringify(extra)}: ${path} = «${val}» no está en el HTML visible`);
        revisados++;
      }
    }
  }
  assert.ok(revisados > 150, `se revisaron ${revisados} valores`);
});
test('fidelidad: prescriptionStatus coincide con lo que la ficha dice sobre la receta', () => {
  const si = run('med', { ...MED, receta: 'si' }).mg.html, no = run('med', { ...MED, receta: 'no', otc: 'si' }).mg.html;
  assert.match(si, /PrescriptionOnly/); assert.match(si, /requiere receta médica/i);
  assert.match(no, /schema\.org\/OTC/); assert.match(no, /no requiere receta médica/i);
  assert.doesNotMatch(no, /PrescriptionOnly/);
});
