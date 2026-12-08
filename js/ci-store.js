/* Category Intelligence — almacenamiento de los datos de rendimiento en IndexedDB.
 * Es el único módulo de Category Intelligence que toca indexedDB (junto con knowledge-db.js en el resto de la app).
 * Los datos de Search Console son miles de filas: no caben en localStorage (≈5 MB). Una entrada por categoría. */
(function (root) {
'use strict';
const NAME = 'fichas-ci', STORE = 'perf';
const available = () => { try { return typeof indexedDB !== 'undefined' && !!indexedDB; } catch (e) { return false; } };
const open = () => new Promise((res, rej) => { const q = indexedDB.open(NAME, 1); q.onupgradeneeded = () => q.result.createObjectStore(STORE); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
/* Guarda las categorías de `puts` ({id: valor}) y borra las de `dels` ([id]). */
async function write(puts, dels) {
  const db = await open();
  try {
    await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'), os = tx.objectStore(STORE); Object.entries(puts || {}).forEach(([k, v]) => os.put(v, k)); (dels || []).forEach(k => os.delete(k)); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); });
  } finally { db.close(); }
}
async function readAll() {
  const db = await open();
  try { return await new Promise((res, rej) => { const out = {}, c = db.transaction(STORE, 'readonly').objectStore(STORE).openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } else res(out); }; c.onerror = () => rej(c.error); }); } finally { db.close(); }
}
root.FichasCIStore = { available, write, readAll };
})(typeof self !== 'undefined' ? self : this);
