'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Cloud = require('../js/cloud.js');
const { fakeSupabase } = require('./helpers/fake-supabase.js');

const CFG = { url: 'https://abc.supabase.co', anonKey: 'sb_publishable_' + 'x'.repeat(20) };
const med = (id, sku, extra) => ({ id, sku, cat: 'medicamentos', fields: { marca: 'Tempra' }, ...extra });
async function device(fake, name) {
  const st = {}; let lote = [], audit = [], data = {};
  const c = Cloud.createClient(CFG, { fetch: fake.fetch });
  await c.signIn('yo@x.mx', 'secreto');
  const io = { getLote: () => lote, setLote: l => { lote = l; }, getAudit: () => audit, setAudit: a => { audit = a; }, getData: () => data, setData: (k, v) => { data[k] = v; } };
  return { name, st, c, io, get lote() { return lote; }, set lote(v) { lote = v; }, get audit() { return audit; }, set audit(v) { audit = v; }, data, sync: o => Cloud.syncAll(c, st, io, o) };
}

test('nube: la configuración se valida y rechaza la clave service_role', () => {
  assert.equal(Cloud.validConfig(CFG), '');
  assert.match(Cloud.validConfig({ url: 'http://otro.com', anonKey: CFG.anonKey }), /xxxx\.supabase\.co/);
  assert.match(Cloud.validConfig({ url: CFG.url, anonKey: 'corta' }), /clave pública/);
  const srv = 'h.' + Buffer.from(JSON.stringify({ role: 'service_role' })).toString('base64url') + '.s' + 'x'.repeat(20);
  assert.match(Cloud.validConfig({ url: CFG.url, anonKey: srv }), /service_role/);
  assert.equal(Cloud.cleanUrl('https://abc.supabase.co/rest/v1/'), 'https://abc.supabase.co');
});

test('nube: la huella no depende del orden de las claves', () => {
  assert.equal(Cloud.hash({ a: 1, b: { c: [1, 2], d: 'x' } }), Cloud.hash({ b: { d: 'x', c: [1, 2] }, a: 1 }));
  assert.notEqual(Cloud.hash({ a: 1 }), Cloud.hash({ a: 2 }));
});

test('nube: iniciar sesión, errores claros y renovación de la sesión', async () => {
  const fake = fakeSupabase();
  const c = Cloud.createClient(CFG, { fetch: fake.fetch });
  await assert.rejects(() => c.signIn('a@b.c', 'mal'), /Correo o contraseña incorrectos/);
  await assert.rejects(() => c.select('productos'), /Inicia sesión/);
  const u = await c.signIn('a@b.c', 'secreto'); assert.equal(u.email, 'a@b.c');
  fake.rejectNext(1);                                   // el token caducó a mitad de camino: se renueva y se reintenta
  assert.deepEqual(await c.select('productos'), []);
  assert.ok(fake.calls.some(x => x.search.includes('grant_type=refresh_token')));
  fake.offline = true; await assert.rejects(() => c.select('productos'), /No hay conexión/);
  fake.offline = false;
  const bad = Cloud.createClient(CFG, { fetch: async () => ({ ok: false, status: 404, text: async () => JSON.stringify({ code: 'PGRST205' }) }) });
  assert.ok(bad);
});

test('nube: la primera sincronización sube productos, trazabilidad y datos; otro equipo los baja', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  A.lote = [med('1', 'S1', { impl: { magento: '2026-12-03' }, createdAt: '2026-12-03T10:00:00Z' }), med('2', 'S2')];
  A.audit = [{ id: 'e1', at: '2026-12-03T10:00:00Z', action: 'producto_agregado', sku: 'S1', details: {} }];
  A.data['fichas.catalog.v1'] = { entries: [{ sku: 'S1' }], links: [] };
  const ra = await A.sync();
  assert.equal(ra.productos.pushed, 2); assert.equal(ra.eventos.pushed, 1); assert.equal(ra.datos.pushed, 1);
  assert.equal(fake.tables.productos.size, 2); assert.equal(fake.tables.eventos.size, 1);
  const rb = await B.sync();
  assert.equal(rb.productos.pulled, 2); assert.equal(rb.eventos.pulled, 1); assert.deepEqual(rb.datos.keys, ['fichas.catalog.v1']);
  assert.deepEqual(B.lote.find(x => x.id === '1').impl, { magento: '2026-12-03' });
  assert.equal(B.audit[0].action, 'producto_agregado');
  const again = await A.sync();       // nada nuevo: no vuelve a subir nada
  assert.equal(again.productos.pushed, 0); assert.equal(again.eventos.pushed, 0); assert.equal(again.datos.pushed, 0);
});

test('nube: un cambio de un solo lado se propaga; si cambian los dos gana lo local y la nube guarda la versión anterior', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  A.lote = [med('1', 'S1')]; await A.sync(); await B.sync();
  A.lote = [{ ...A.lote[0], fields: { marca: 'Dolofin' } }]; await A.sync();
  const r = await B.sync(); assert.equal(r.productos.pulled, 1); assert.equal(B.lote[0].fields.marca, 'Dolofin');
  // los dos editan el mismo SKU sin sincronizar
  A.lote = [{ ...A.lote[0], fields: { marca: 'De A' } }];
  B.lote = [{ ...B.lote[0], fields: { marca: 'De B' } }];
  await A.sync();
  const rb = await B.sync(); assert.equal(rb.productos.conflicts, 1);
  assert.equal(B.lote[0].fields.marca, 'De B', 'lo local gana');
  assert.equal(fake.tables.productos.get('1').data.fields.marca, 'De B');
  assert.ok(fake.tables.versiones.some(v => v.data.fields.marca === 'De A'), 'la versión anterior queda en el historial');
  const ra = await A.sync(); assert.equal(A.lote[0].fields.marca, 'De B'); assert.equal(ra.productos.pulled, 1);
});

test('nube: borrar un producto lo marca borrado en la nube y se quita en el otro equipo; vaciar todo no borra la nube', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  A.lote = [med('1', 'S1'), med('2', 'S2')]; await A.sync(); await B.sync();
  A.lote = [A.lote[1]]; const ra = await A.sync();
  assert.equal(ra.productos.removedRemote, 1); assert.equal(fake.tables.productos.get('1').deleted, true);
  assert.ok(fake.tables.productos.get('1').data.sku === 'S1', 'los datos siguen en la nube');
  const rb = await B.sync(); assert.equal(rb.productos.removed, 1); assert.deepEqual(B.lote.map(x => x.id), ['2']);
  A.lote = []; await A.sync();
  assert.equal(fake.tables.productos.get('2').deleted, false, 'una lista local vacía nunca borra la nube');
  assert.deepEqual(A.lote.map(x => x.id), ['2'], 'en cambio, se vuelve a traer');
});

test('nube: la trazabilidad une eventos de dos equipos sin duplicar', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  A.audit = [{ id: 'a1', at: '2026-12-01T10:00:00Z', action: 'x', sku: 'S1' }]; await A.sync();
  B.audit = [{ id: 'b1', at: '2026-12-02T10:00:00Z', action: 'y', sku: 'S2' }]; await B.sync();
  await A.sync(); await B.sync();
  assert.deepEqual(A.audit.map(e => e.id), ['a1', 'b1']); assert.deepEqual(B.audit.map(e => e.id), ['a1', 'b1']);
  assert.equal(fake.tables.eventos.size, 2);
});

test('nube: datos sueltos con conflicto, y el conocimiento se une por registro', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  A.data['fichas.mc.v1'] = { a: 1 }; await A.sync(); await B.sync();
  assert.deepEqual(B.data['fichas.mc.v1'], { a: 1 });
  const mk = (stores, imported) => ({ export: async () => ({ stores }), import: async s => imported.push(s) });
  const impA = [], impB = [];
  const stA = { entities: [{ id: 'e1', updatedAt: '2026-12-01T00:00:00Z', name: 'Asofarma' }], evidence: [{ id: 'v1', at: '2026-12-01T00:00:00Z' }] };
  const kA = await Cloud.syncKnowledge(A.c, A.st, mk(stA, impA)); assert.equal(kA.report.pushed, 2);
  const stB = { entities: [{ id: 'e2', updatedAt: '2026-12-02T00:00:00Z', name: 'Genomma' }], evidence: [] };
  const kB = await Cloud.syncKnowledge(B.c, B.st, mk(stB, impB));
  assert.equal(kB.report.pulled, 2); assert.deepEqual(impB[0].entities.map(x => x.id), ['e1']); assert.deepEqual(impB[0].evidence.map(x => x.id), ['v1']);
  const kA2 = await Cloud.syncKnowledge(A.c, A.st, mk(stA, impA));
  assert.equal(kA2.report.pulled, 1, 'baja lo de B'); assert.equal(kA2.report.pushed, 0, 'no vuelve a subir lo que ya subió');
  const kA3 = await Cloud.syncKnowledge(A.c, A.st, mk({ entities: [...stA.entities, ...stB.entities], evidence: stA.evidence }, impA));
  assert.equal(kA3.report.pulled, 0, 'el eco de lo que ya tengo no se importa');
});

test('nube: una tabla que no existe da un mensaje que dice qué hacer', async () => {
  const fake = fakeSupabase(); const A = await device(fake, 'A');
  const orig = fake.fetch; const c = Cloud.createClient(CFG, { fetch: (u, i) => /productos/.test(u) ? Promise.resolve({ ok: false, status: 404, text: async () => JSON.stringify({ code: 'PGRST205' }) }) : orig(u, i) });
  await c.signIn('a@b.c', 'secreto');
  await assert.rejects(() => c.select('productos'), /supabase\/schema\.sql/);
  assert.ok(A);
});

test('nube: un error de Supabase dice en qué tabla fue y con qué código; el SQL viejo se reconoce', async () => {
  const fake = fakeSupabase(); const orig = fake.fetch;
  const bad = body => Cloud.createClient(CFG, { fetch: (u, i) => /\/rest\/v1\//.test(u) ? Promise.resolve({ ok: false, status: 400, text: async () => JSON.stringify(body) }) : orig(u, i) });
  const c1 = bad({ code: '22P02', message: 'invalid input syntax', details: 'fila 3', hint: 'revisa' }); await c1.signIn('a@b.c', 'secreto');
  await assert.rejects(() => c1.select('datos'), /400 en «datos».*invalid input syntax.*22P02.*fila 3.*revisa/);
  const c2 = bad({ message: 'record "old" has no field "data"' }); await c2.signIn('a@b.c', 'secreto');
  await assert.rejects(() => c2.upsert('datos', [{ key: 'k', value: 1 }], { onConflict: 'key' }), /versión vieja.*schema\.sql/);
});

test('nube: la llave de IA sube, baja a otra computadora, y el estado solo guarda su huella', async () => {
  const fake = fakeSupabase();
  const A = await device(fake, 'A'); const B = await device(fake, 'B');
  const secA = { cohere: 'co-secreta-123' }; const secB = { cohere: '' }; const setB = [];
  A.io.getSecrets = () => secA; A.io.setSecret = () => {};
  B.io.getSecrets = () => secB; B.io.setSecret = (k, v) => { secB[k] = v; setB.push(k); };
  const ra = await A.sync({ secrets: true }); assert.equal(ra.secretos.pushed, 1);
  assert.equal(fake.tables.secretos.get('cohere').valor, 'co-secreta-123');
  const rb = await B.sync({ secrets: true }); assert.equal(rb.secretos.pulled, 1); assert.equal(secB.cohere, 'co-secreta-123');
  assert.ok(!JSON.stringify(A.st).includes('co-secreta-123') && !JSON.stringify(B.st).includes('co-secreta-123'), 'el valor nunca queda en el estado');
  const again = await A.sync({ secrets: true }); assert.equal(again.secretos.pushed, 0);
  secA.cohere = 'co-nueva-456';                       // cambio de llave en A: sube, y B la baja
  await A.sync({ secrets: true }); const rb2 = await B.sync({ secrets: true });
  assert.equal(rb2.secretos.pulled, 1); assert.equal(secB.cohere, 'co-nueva-456');
  const off = await A.sync();                          // sin la opción no toca los secretos
  assert.ok(!off.secretos);
});
