'use strict';
/* Nube (Supabase) dentro de la app: conectar, sincronizar, salir y no guardar la contraseña. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot, skip, wait } = require('./helpers/boot');
const { fakeSupabase } = require('./helpers/fake-supabase');

const URL_ = 'https://abc.supabase.co', KEY = 'sb_publishable_' + 'x'.repeat(20);
async function connect(a, fake, over) {
  a.w.fetch = fake.fetch; a.w.FichasCloudConfig = (over && over.preset) || { url: '', anonKey: '' };   // la prueba no depende del proyecto real de cloud-config.js
  a.d.getElementById('set-open').click(); a.d.querySelector('[data-settab="nube"]').click(); await wait(100);
  const set = (id, v) => { a.d.getElementById(id).value = v; };
  set('cloud-url', (over && over.url) || URL_); set('cloud-key', (over && over.key) || KEY); set('cloud-email', 'yo@x.mx'); set('cloud-pass', (over && over.pass) || 'secreto');
  a.d.getElementById('cloud-login').click();
  for (let i = 0; i < 40 && /Sincronizando|^$/.test(a.d.getElementById('cloud-status').textContent) ; i++) await wait(50);
  await wait(100);
}

test('nube: el panel está en Ajustes y rechaza una clave service_role y datos incompletos', { skip }, async () => {
  const a = boot(); const fake = fakeSupabase();
  assert.ok(a.d.getElementById('cloud-form'));
  const srv = 'h.' + Buffer.from(JSON.stringify({ role: 'service_role' })).toString('base64url') + '.s' + 'x'.repeat(20);
  await connect(a, fake, { key: srv });
  assert.match(a.text('#cloud-status'), /service_role/);
  assert.equal(fake.calls.length, 0, 'ni siquiera intenta conectar');
  await connect(a, fake, { url: 'https://otro.com' });
  assert.match(a.text('#cloud-status'), /supabase\.co/);
  assert.deepEqual(a.errors, []);
});

test('nube: conectar sube los productos, la contraseña no se guarda y salir deja los datos', { skip }, async () => {
  const a = boot(); const fake = fakeSupabase();
  a.addMed('A1', 'Tempra', '30'); a.addMed('A2', 'Dolofin', '20');
  await connect(a, fake);
  assert.equal(fake.tables.productos.size, 2);
  assert.ok([...fake.tables.eventos.values()].length >= 2, 'la trazabilidad también sube');
  assert.match(a.text('#cloud-status'), /Sincronizado.*subió 2 productos/);
  assert.equal(a.d.getElementById('cloud-conn').hidden, false); assert.equal(a.d.getElementById('cloud-form').hidden, true);
  const ls = a.ls(); assert.ok(!JSON.stringify(ls).includes('secreto'), 'la contraseña no se guarda');
  assert.equal(JSON.parse(ls['fichas.cloud.v1']).url, URL_);
  // otro cambio + «Sincronizar ahora»
  a.addMed('A3', 'Asoflon', '10'); await a.wait(50);
  a.d.getElementById('cloud-sync').click(); await wait(400);
  assert.equal(fake.tables.productos.size, 3);
  assert.match(a.text('#cloud-status'), /subió 1 producto\b/);
  a.d.getElementById('cloud-out').click(); await wait(50);
  assert.equal(a.d.getElementById('cloud-form').hidden, false);
  assert.equal(a.rows().length, 3, 'los productos siguen en el navegador');
  assert.deepEqual(a.errors, []);
});

test('nube: otro navegador conecta y baja los productos con sus marcas', { skip }, async () => {
  const fake = fakeSupabase();
  const A = boot(); A.addMed('A1', 'Tempra', '30');
  const lote = JSON.parse(A.w.localStorage.getItem('fichas.lote.v1')); lote[0].impl = { magentoOff: '2026-12-07' };
  A.w.localStorage.setItem('fichas.lote.v1', JSON.stringify(lote));
  const A2 = boot(A.ls()); await connect(A2, fake);
  const B = boot(); await connect(B, fake);
  await wait(200);
  assert.equal(B.rows().length, 1);
  assert.match(B.d.querySelector('#lote-body tr[data-id]').textContent, /Deshabilitado en Magento/);
  assert.deepEqual(B.errors, []);
});

test('nube: contraseña incorrecta y sin internet muestran un mensaje claro', { skip }, async () => {
  const a = boot(); const fake = fakeSupabase();
  await connect(a, fake, { pass: 'mal' });
  assert.match(a.text('#cloud-status'), /Correo o contraseña incorrectos/);
  fake.offline = true; await connect(a, fake);
  assert.match(a.text('#cloud-status'), /No hay conexión/);
  assert.equal(a.d.getElementById('cloud-form').hidden, false);
});

test('nube: con el proyecto preconfigurado en js/cloud-config.js solo se pide correo y contraseña', { skip }, async () => {
  const a = boot(); const fake = fakeSupabase();
  a.w.FichasCloudConfig = { url: URL_, anonKey: KEY };
  a.w.fetch = fake.fetch; a.addMed('A1', 'Tempra', '30');
  a.d.getElementById('set-open').click(); a.d.querySelector('[data-settab="nube"]').click(); await wait(100);
  a.d.getElementById('cloud-email').value = 'yo@x.mx'; a.d.getElementById('cloud-pass').value = 'secreto';
  a.d.getElementById('cloud-login').click(); await wait(500);
  assert.equal(fake.tables.productos.size, 1);
  a.d.getElementById('cloud-out').click(); await wait(50);
  assert.equal(a.d.getElementById('cloud-f-url').hidden, true);
  assert.match(a.text('#cloud-preset'), /abc\.supabase\.co/);
  assert.equal(a.d.getElementById('cloud-email').value, 'yo@x.mx', 'recuerda el correo, nunca la contraseña');
  assert.deepEqual(a.errors, []);
});

test('nube: la llave de IA se guarda en la nube y se puede quitar; con la opción apagada no sube', { skip }, async () => {
  const a = boot(); const fake = fakeSupabase();
  a.w.localStorage.setItem('cohere_api_key_local', 'co-llave-de-prueba');
  await connect(a, fake);
  assert.equal(fake.tables.secretos.get('cohere').valor, 'co-llave-de-prueba');
  assert.match(a.text('#cloud-status'), /llave de IA subida/);
  assert.ok(!JSON.stringify(a.ls()['fichas.cloud.state.v1']).includes('co-llave-de-prueba'));
  const B = boot(); await connect(B, fake); await wait(200);
  assert.equal(B.w.localStorage.getItem('cohere_api_key_local'), 'co-llave-de-prueba', 'otra computadora la recibe');
  assert.equal(B.d.getElementById('ai-key').value, 'co-llave-de-prueba');
  a.d.getElementById('cloud-keydel').click(); await wait(50);
  await a.confirm(true); await wait(200);
  assert.equal(fake.tables.secretos.size, 0, 'se quitó de la nube');
  assert.equal(a.w.localStorage.getItem('cohere_api_key_local'), 'co-llave-de-prueba', 'y se queda en este navegador');
  assert.equal(a.d.getElementById('cloud-keysync').checked, false);
  assert.deepEqual(a.errors, []);
});
