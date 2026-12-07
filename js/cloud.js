/*
 * Nube (Supabase): copia compartida de todo lo que guarda la herramienta.
 * La app sigue trabajando en el navegador; este módulo sube y baja los cambios. Sin SDK: usa fetch contra la API REST de Supabase.
 * Funciones sin DOM: se prueban con un Supabase simulado. La clave de IA nunca se sincroniza.
 *
 * Reglas de unión (una por tabla, ver supabase/schema.sql):
 *  - Productos: cada producto lleva una huella de la última versión sincronizada. Si solo cambió uno de los lados, gana ese.
 *    Si cambiaron los dos, gana lo local y la versión anterior de la nube queda en el historial (tabla «versiones»).
 *  - Borrar un producto solo lo marca como borrado en la nube.
 *  - Trazabilidad: solo se agregan eventos. Si dos personas agregan, se unen ordenados por fecha.
 *  - Datos sueltos (catálogo, diccionarios, ajustes): misma regla que los productos.
 *  - Conocimiento: se une por registro, gana el más reciente; la evidencia no se sobrescribe.
 */
(function (root) {
'use strict';

const DATA_KEYS = Object.freeze(['fichas.catalog.v1', 'fichas.clasif.v1', 'fichas.categorias.v1', 'fichas.canonical.v1', 'fichas.dic.v1', 'fichas.content.v1', 'fichas.exp.v2', 'fichas.keep.v1', 'fichas.bulk.dismissed.v1', 'fichas.fam.dismissed.v1', 'fichas.k.dismissed.v1', 'fichas.logo.v1', 'fichas.meta.v2', 'fichas.mc.v1', 'fichas.quality.v1', 'fichas.seo.v1', 'fichas.score360.v1', 'fichas.magento.readiness.v1']);
const SYNC_KEYS = Object.freeze(['fichas.lote.v1', 'fichas.audit.v1', ...DATA_KEYS]);
const PAGE = 500;

class CloudError extends Error { constructor(code, message) { super(message); this.name = 'CloudError'; this.code = code; } }

/* Huella estable: no depende del orden de las claves. */
function stable(v) {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
function hash(v) {
  const s = stable(v); let a = 0x811c9dc5, b = 5381;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = ((b * 33) ^ c) >>> 0; }
  return a.toString(36) + b.toString(36) + s.length.toString(36);
}
const enc = encodeURIComponent;
const chunk = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };
const inList = ids => '(' + ids.map(i => '"' + String(i).replace(/"/g, '\\"') + '"').join(',') + ')';

function cleanUrl(u) { return String(u || '').trim().replace(/\/+$/, '').replace(/\/(rest|auth)\/v1$/, ''); }
function validConfig(cfg) {
  const url = cleanUrl(cfg && cfg.url);
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.(co|in)$/i.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url)) return 'La dirección debe verse así: https://xxxx.supabase.co';
  const k = String((cfg && cfg.anonKey) || '').trim();
  if (k.length < 20) return 'Falta la clave pública (anon o publishable).';
  if (/service_role/i.test(k) || (k.split('.').length === 3 && (() => { try { return JSON.parse(atob(k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'; } catch (_) { return false; } })())) return 'Esa es la clave service_role: no la uses aquí. Copia la clave anon o publishable.';
  return '';
}

/* ---------- Cliente ---------- */
function createClient(cfg, o) {
  o = o || {};
  const f = o.fetch || ((...a) => fetch(...a));
  const now = o.now || (() => Date.now());
  const url = cleanUrl(cfg.url), anon = String(cfg.anonKey || '').trim();
  let session = cfg.session || null;
  const onSession = o.onSession || (() => {});

  async function raw(path, init) {
    let res;
    try { res = await f(url + path, init); } catch (e) { throw new CloudError('network', 'No hay conexión con Supabase.'); }
    const text = await res.text(); let body = null;
    if (text) { try { body = JSON.parse(text); } catch (_) { body = text; } }
    return { ok: res.ok, status: res.status, body };
  }
  const authHead = () => ({ apikey: anon, 'Content-Type': 'application/json' });
  function setSession(b) {
    session = { access_token: b.access_token, refresh_token: b.refresh_token, expires_at: now() + (Number(b.expires_in) || 3600) * 1000, user: { id: b.user && b.user.id, email: b.user && b.user.email } };
    onSession(session); return session;
  }
  async function signIn(email, password) {
    const r = await raw('/auth/v1/token?grant_type=password', { method: 'POST', headers: authHead(), body: JSON.stringify({ email, password }) });
    if (!r.ok) throw new CloudError(r.status === 400 ? 'credentials' : 'auth', r.status === 400 ? 'Correo o contraseña incorrectos.' : 'No se pudo iniciar sesión (' + r.status + ').');
    return setSession(r.body).user;
  }
  async function refresh() {
    if (!session || !session.refresh_token) throw new CloudError('auth', 'Vuelve a iniciar sesión.');
    const r = await raw('/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: authHead(), body: JSON.stringify({ refresh_token: session.refresh_token }) });
    if (!r.ok) { session = null; onSession(null); throw new CloudError('auth', 'La sesión caducó. Vuelve a iniciar sesión.'); }
    return setSession(r.body);
  }
  function signOut() { session = null; onSession(null); }
  async function rest(method, path, body, prefer) {
    if (!session) throw new CloudError('auth', 'Inicia sesión para sincronizar.');
    if (session.expires_at - now() < 60000) await refresh();
    const send = () => raw('/rest/v1/' + path, { method, headers: Object.assign({ apikey: anon, Authorization: 'Bearer ' + session.access_token, 'Content-Type': 'application/json' }, prefer ? { Prefer: prefer } : {}), body: body === undefined ? undefined : JSON.stringify(body) });
    let r = await send();
    if (r.status === 401) { await refresh(); r = await send(); }
    if (!r.ok) {
      const code = r.body && r.body.code, msg = (r.body && (r.body.message || r.body.error)) || '';
      if (r.status === 404 || code === 'PGRST205' || code === '42P01') throw new CloudError('schema', 'Faltan las tablas en Supabase: ejecuta supabase/schema.sql en el SQL Editor.');
      if (r.status === 403 || code === '42501') throw new CloudError('denied', 'Supabase no te deja escribir ahí. Revisa que ejecutaste el SQL completo y que tu usuario existe.');
      if (/record "old"|record "new"/.test(msg)) throw new CloudError('schema-old', 'El SQL de Supabase es la versión vieja (' + msg + '). Vuelve a ejecutar supabase/schema.sql completo en el SQL Editor.');
      const det = r.body && typeof r.body === 'object' ? [r.body.code, r.body.details, r.body.hint].filter(Boolean).join(' · ') : '';
      throw new CloudError('http', 'Supabase respondió ' + r.status + ' en «' + String(path).split('?')[0] + '»' + (msg ? ': ' + msg : '') + (det ? ' (' + det + ')' : '') + '.');
    }
    return r.body;
  }
  /* Lee todas las filas, de 500 en 500. */
  async function select(table, o2) {
    o2 = o2 || {}; const out = [];
    for (let off = 0; ; off += PAGE) {
      const q = [`select=${enc(o2.select || '*')}`, o2.filter || '', o2.order ? `order=${o2.order}` : '', `limit=${PAGE}`, `offset=${off}`].filter(Boolean).join('&');
      const rows = await rest('GET', `${table}?${q}`);
      if (!Array.isArray(rows)) break;
      out.push(...rows); if (rows.length < PAGE) break;
    }
    return out;
  }
  async function upsert(table, rows, o2) {
    o2 = o2 || {}; if (!rows.length) return 0;
    const prefer = (o2.ignore ? 'resolution=ignore-duplicates' : 'resolution=merge-duplicates') + ',return=minimal';
    for (const part of chunk(rows, o2.size || 100)) await rest('POST', `${table}?on_conflict=${enc(o2.onConflict || 'id')}`, part, prefer);
    return rows.length;
  }
  async function patch(table, filter, body) { await rest('PATCH', `${table}?${filter}`, body, 'return=minimal'); }
  return { signIn, signOut, refresh, rest, select, upsert, patch, session: () => session, url, anon };
}

/* ---------- Productos ---------- */
async function syncProducts(c, st, local) {
  st.base = st.base || {};
  const rep = { pushed: 0, pulled: 0, removed: 0, conflicts: 0 };
  const order = []; const byId = new Map();
  (local || []).forEach(x => { if (x && x.id != null) { byId.set(String(x.id), x); order.push(String(x.id)); } });
  if (!order.length && Object.keys(st.base).length) { st.base = {}; st.pullProductos = ''; }   // lista local vacía: no se borra la nube, se vuelve a traer
  const cursor = st.pullProductos || '';
  const remote = await c.select('productos', { select: 'id,sku,data,deleted,updated_at', filter: cursor ? `updated_at=gt.${enc(cursor)}` : '', order: 'updated_at.asc' });
  const touched = new Set(), push = [], tomb = []; let maxAt = cursor;
  for (const r of remote) {
    if (r.updated_at > maxAt) maxAt = r.updated_at;
    const id = String(r.id); touched.add(id);
    const L = byId.get(id), hb = st.base[id], hl = L ? hash(L) : null;
    if (r.deleted) {
      if (!L) { delete st.base[id]; continue; }
      if (hl === hb) { byId.delete(id); delete st.base[id]; rep.removed++; }
      else { push.push(L); rep.conflicts++; }
      continue;
    }
    const hr = hash(r.data);
    if (!L) {
      if (hb !== undefined && hr === hb) tomb.push(id);                 // lo borré yo y la nube aún lo tiene
      else { byId.set(id, r.data); order.push(id); st.base[id] = hr; rep.pulled++; }
    } else if (hl === hr) st.base[id] = hl;
    else if (hl === hb) { byId.set(id, r.data); st.base[id] = hr; rep.pulled++; }
    else if (hr === hb) push.push(L);
    else { push.push(L); rep.conflicts++; }
  }
  for (const id of order) {
    if (touched.has(id) || !byId.has(id)) continue;
    const L = byId.get(id), h = hash(L);
    if (st.base[id] !== h) push.push(L);
  }
  const gone = Object.keys(st.base).filter(id => !byId.has(id) && !touched.has(id));
  tomb.push(...gone);
  const pushIds = new Set();
  const rows = push.filter(L => { const id = String(L.id); if (pushIds.has(id)) return false; pushIds.add(id); return true; }).map(L => ({ id: String(L.id), sku: String(L.sku || ''), data: L, deleted: false }));
  await c.upsert('productos', rows, { size: 100 });
  rows.forEach(r => { st.base[r.id] = hash(r.data); });
  rep.pushed = rows.length;
  for (const part of chunk([...new Set(tomb)], 50)) await c.patch('productos', `id=in.${enc(inList(part))}`, { deleted: true });
  tomb.forEach(id => { delete st.base[id]; });
  rep.removedRemote = new Set(tomb).size;
  st.pullProductos = maxAt;
  return { items: order.filter(id => byId.has(id)).map(id => byId.get(id)), report: rep };
}

/* ---------- Trazabilidad ---------- */
async function syncEvents(c, st, audit) {
  st.evSent = st.evSent || {};
  const rep = { pushed: 0, pulled: 0 };
  const have = new Set((audit || []).map(e => e && e.id).filter(Boolean));
  const cursor = st.pullEventos || '';
  const remote = await c.select('eventos', { select: 'id,data,created_at', filter: cursor ? `created_at=gt.${enc(cursor)}` : '', order: 'created_at.asc' });
  let maxAt = cursor; const add = [];
  for (const r of remote) {
    if (r.created_at > maxAt) maxAt = r.created_at;
    if (!have.has(r.id) && !st.evSent[r.id] && r.data) { add.push(r.data); have.add(r.id); }
    st.evSent[r.id] = 1;
  }
  const out = (audit || []).concat(add);
  const fresh = out.filter(e => e && e.id && !st.evSent[e.id]);
  await c.upsert('eventos', fresh.map(e => ({ id: String(e.id), at: e.at || new Date().toISOString(), action: String(e.action || ''), sku: String(e.sku || ''), data: e })), { ignore: true, size: 200 });
  fresh.forEach(e => { st.evSent[e.id] = 1; });
  rep.pushed = fresh.length; rep.pulled = add.length;
  const ids = Object.keys(st.evSent); if (ids.length > 50000) ids.slice(0, ids.length - 50000).forEach(i => { delete st.evSent[i]; });
  st.pullEventos = maxAt;
  if (add.length) out.sort((a, b) => String(a.at || '').localeCompare(String(b.at || '')));
  return { audit: out, report: rep };
}

/* ---------- Datos sueltos ---------- */
async function syncData(c, st, localMap) {
  st.dataBase = st.dataBase || {};
  const rep = { pushed: 0, pulled: 0, conflicts: 0 };
  const cursor = st.pullDatos || '';
  const remote = await c.select('datos', { select: 'key,value,updated_at', filter: cursor ? `updated_at=gt.${enc(cursor)}` : '', order: 'updated_at.asc' });
  const apply = {}, push = []; const touched = new Set(); let maxAt = cursor;
  for (const r of remote) {
    if (r.updated_at > maxAt) maxAt = r.updated_at;
    if (!DATA_KEYS.includes(r.key)) continue;
    touched.add(r.key);
    const L = localMap[r.key], hb = st.dataBase[r.key], hl = L === undefined || L === null ? null : hash(L), hr = hash(r.value);
    if (hl === hr) st.dataBase[r.key] = hl;
    else if (hl === null || hl === hb) { apply[r.key] = r.value; st.dataBase[r.key] = hr; rep.pulled++; }
    else if (hr === hb) push.push(r.key);
    else { push.push(r.key); rep.conflicts++; }
  }
  for (const k of DATA_KEYS) {
    if (touched.has(k)) continue;
    const L = localMap[k]; if (L === undefined || L === null) continue;
    if (st.dataBase[k] !== hash(L)) push.push(k);
  }
  const rows = [...new Set(push)].map(k => ({ key: k, value: localMap[k] }));
  await c.upsert('datos', rows, { onConflict: 'key', size: 20 });
  rows.forEach(r => { st.dataBase[r.key] = hash(r.value); });
  rep.pushed = rows.length; st.pullDatos = maxAt;
  return { apply, report: rep };
}

/* ---------- Secretos (llave de Cohere) ----------
 * local: { nombre: valor }. Misma regla que los datos sueltos; en el estado solo se guarda la huella, nunca el valor. */
async function syncSecrets(c, st, local) {
  st.secBase = st.secBase || {};
  const rep = { pushed: 0, pulled: 0 };
  const remote = await c.select('secretos', { select: 'nombre,valor' });
  const rmap = Object.fromEntries(remote.map(r => [r.nombre, r.valor]));
  const apply = {}, push = [];
  for (const n of Object.keys(local)) {
    const L = local[n] || '', R = rmap[n] || '', hl = L ? hash(L) : null, hr = R ? hash(R) : null, hb = st.secBase[n];
    if (!L && !R) continue;
    if (hl === hr) st.secBase[n] = hl;
    else if (!L || hl === hb) { apply[n] = R; st.secBase[n] = hr; rep.pulled++; }
    else push.push(n);
  }
  await c.upsert('secretos', push.map(n => ({ nombre: n, valor: local[n] })), { onConflict: 'nombre', size: 10 });
  push.forEach(n => { st.secBase[n] = hash(local[n]); }); rep.pushed = push.length;
  return { apply, report: rep };
}

/* ---------- Conocimiento ---------- */
const kStamp = r => String((r && (r.updatedAt || r.createdAt || r.openedAt || r.at)) || '');
async function syncKnowledge(c, st, k) {
  const rep = { pushed: 0, pulled: 0 };
  const exp = await k.export(); const stores = (exp && exp.stores) || {};
  const local = new Map();
  Object.entries(stores).forEach(([s, list]) => (list || []).forEach(r => { if (r && r.id != null) local.set(s + '\u0001' + r.id, kStamp(r)); }));
  const cursor = st.pullK || '';
  const remote = await c.select('conocimiento', { select: 'store,id,data,updated_at', filter: cursor ? `updated_at=gt.${enc(cursor)}` : '', order: 'updated_at.asc' });
  const incoming = {}; let maxAt = cursor;
  for (const r of remote) {
    if (r.updated_at > maxAt) maxAt = r.updated_at;
    const key = r.store + '\u0001' + r.id;
    if (local.has(key) && !(kStamp(r.data) > local.get(key))) continue;      // lo mío es igual o más nuevo (o es el eco de lo que subí)
    (incoming[r.store] = incoming[r.store] || []).push(r.data); rep.pulled++;
  }
  if (rep.pulled) await k.import(incoming);
  const since = st.kPush || '';
  const rows = [];
  Object.entries(stores).forEach(([s, list]) => (list || []).forEach(r => { if (r && r.id != null && (!since || kStamp(r) > since)) rows.push({ store: s, id: String(r.id), data: r }); }));
  const ev = rows.filter(r => r.store === 'evidence'), rest = rows.filter(r => r.store !== 'evidence');
  await c.upsert('conocimiento', rest, { onConflict: 'store,id', size: 200 });
  await c.upsert('conocimiento', ev, { onConflict: 'store,id', size: 200, ignore: true });
  rep.pushed = rows.length;
  let top = since; local.forEach(v => { if (v > top) top = v; });
  st.kPush = top; st.pullK = maxAt;
  return { report: rep };
}

/* ---------- Todo junto ----------
 * io: { getLote, setLote, getAudit, setAudit, getData() → {clave: valor}, setData(clave, valor), knowledge?: {export, import} }
 * o: { data: boolean, knowledge: boolean } qué partes sincronizar esta vez. */
async function syncAll(c, st, io, o) {
  o = o || {};
  const rep = { productos: null, eventos: null, datos: null, conocimiento: null, at: new Date().toISOString() };
  const p = await syncProducts(c, st, io.getLote());
  io.setLote(p.items, p.report); rep.productos = p.report;
  const e = await syncEvents(c, st, io.getAudit());
  io.setAudit(e.audit, e.report); rep.eventos = e.report;
  if (o.data !== false) {
    const d = await syncData(c, st, io.getData());
    Object.entries(d.apply).forEach(([k, v]) => io.setData(k, v)); rep.datos = Object.assign({ keys: Object.keys(d.apply) }, d.report);
  }
  if (o.secrets && io.getSecrets) {
    const sc = await syncSecrets(c, st, io.getSecrets());
    Object.entries(sc.apply).forEach(([k, v]) => io.setSecret(k, v)); rep.secretos = sc.report;
  }
  if (o.knowledge && io.knowledge) rep.conocimiento = (await syncKnowledge(c, st, io.knowledge)).report;
  st.lastSync = rep.at;
  return rep;
}

const api = { DATA_KEYS, SYNC_KEYS, CloudError, hash, stable, cleanUrl, validConfig, createClient, syncProducts, syncEvents, syncData, syncKnowledge, syncSecrets, syncAll };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasCloud = api;
})(typeof self !== 'undefined' ? self : this);
