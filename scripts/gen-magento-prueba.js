#!/usr/bin/env node
'use strict';
/*
 * Genera el CSV de prueba para validar la importación en Magento, SIN tocar datos reales ni el contrato de exportación.
 * Usa el mismo código de exportación de la aplicación (magentoBatch + batchCsv) con productos sintéticos.
 *
 * Uso:  node scripts/gen-magento-prueba.js SKU_A SKU_B SKU_C [carpeta]
 *   SKU_A, SKU_B, SKU_C: SKUs de TRES productos de PRUEBA que ya existen en un Magento de pruebas (staging). Nunca de producción.
 *   carpeta: dónde dejar los archivos (por defecto docs/magento-prueba).
 * Deja: prueba-importacion.csv (codificación UTF-8) y prueba-esperado.json (lo que la herramienta espera escribir en cada columna).
 */
const fs = require('node:fs');
const path = require('node:path');
const F = require('../js/logic.js');

const [a, b, c, dir = path.join(__dirname, '..', 'docs', 'magento-prueba')] = process.argv.slice(2);
if (!a || !b || !c) { console.error('Uso: node scripts/gen-magento-prueba.js SKU_A SKU_B SKU_C [carpeta]'); process.exit(1); }
const med = { marca: 'Prueba', concentracion: '500 mg', principio: 'Principio Ejemplo', forma: 'Tableta', contenido: 'Caja con 20 tabletas', laboratorio: 'Laboratorio Ejemplo', via: 'Oral', receta: 'no', categoria: 'Prueba' };
const items = [
  { sku: a, cat: 'med', v: { ...med, otc: 'si', indicaciones: 'Texto de prueba de indicaciones', posologia: 'Texto de prueba de posología' }, img: 'prueba-a.jpg', ai: {} },
  { sku: b, cat: 'med', v: { ...med, indicaciones: 'Texto de prueba retenido', posologia: 'Texto de prueba retenido' }, img: 'prueba-b.jpg', ai: {} },
  { sku: c, cat: 'sup', v: { marca: 'Prueba', componente: 'Vitamina C', forma: 'Cápsulas', contenido: 'Frasco con 60 cápsulas', fabricante: 'Fabricante Ejemplo', modo: 'Texto de prueba de modo de consumo', empaque: 'si' }, img: 'prueba-c.jpg', ai: {} }
];
const ex = F.magentoBatch(items, new Set(), F.defMeta(), F.defExp());
if (!ex.contract.ok) { console.error('El contrato no se cumple:', ex.contract.errors); process.exit(2); }
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'prueba-importacion.csv'), F.batchCsv(ex), 'utf8');
const esperado = ex.rows.map((row, i) => ({ sku: items[i].sku, columnasConValor: Object.fromEntries(row.map((v, k) => [F.MAG_HEADER[k], v]).filter(([, v]) => v !== '').map(([k, v]) => [k, String(v).slice(0, 160)])) }));
fs.writeFileSync(path.join(dir, 'prueba-esperado.json'), JSON.stringify({ generado: new Date().toISOString().slice(0, 10), columnas: F.MAG_HEADER.length, atributoDelTitulo: F.defExp().attr, excluidos: ex.excluded, esperado }, null, 1), 'utf8');
console.log(`Listo en ${dir}: ${ex.rows.length} filas, ${F.MAG_HEADER.length} columnas.`);
