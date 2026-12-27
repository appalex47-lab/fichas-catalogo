/*
 * Fichas de catálogo: interfaz.
 * Usa window.Fichas (logic.js). No depende de servicios externos.
 */
(() => {
'use strict';
const {
  CATS,
  TITLE_MAX,
  autoFix,
  titleCaps,
  MC_DESC_MAX,
  merchantFeed,
  merchantText,
  batchCsv,
  computeFor,
  defExp,
  defMeta,
  defMetaCat,
  migrateMeta,
  dupBrand,
  relations,
  encodeCp1252,
  extractRaw,
  extractRows,
  lc,
  lint,
  langCount,
  labelOf,
  magentoBatch,
  mgFull,
  parseBulk,
  parseDic,
  seg,
  templateRows,
  toSheet
} = window.Fichas;
const Catalog = window.FichasCatalog;
const Clasif = window.FichasClasif;
const Bulk = window.FichasBulk || null;
const Backup = window.FichasBackup || null;
const Cloud = window.FichasCloud || null;
const Fam = window.FichasFamilias || null;
var cloudS = null;   // estado de la nube; se crea más abajo (var: persist() puede llamar antes)
const Cat = window.FichasCategorias || null;
const Anomalies = window.FichasAnomalies || { provenanceFor: () => ({}), detectBatch: () => [], summarize: () => ({ total:0,error:0,warning:0,info:0,byType:{} }), event: () => ({}) };
const Normalization = window.FichasNormalization || {};
const Canonical = window.FichasCanonical || { canonicalize: () => ({ schema: 'fichas.canonical.v1', version: '1.0', identity: {}, fields: {}, derived: {}, quality: {}, provenance: {}, anomalyTypes: [] }) };
const Quality = window.FichasQuality || { audit: () => ({ status: 'critico', issues: [], counts: { error: 0, warning: 0, info: 0 } }), summarize: () => ({ total: 0, listo: 0, revisar: 0, critico: 0, errors: 0, warnings: 0 }) };
const Health = window.FichasHealth || { scoreReport: () => ({ score: 0, band: 'critica' }), summarize: () => ({ total: 0, average: null, min: null, max: null, bands: { critica: 0, revisar: 0, buena: 0, excelente: 0 } }), snapshot: () => ({}) , appendHistory: (h) => h || [] };
const Assist = window.FichasAssist || { localAnswer: () => null, why: () => null, parseActions: () => [], parseAction: () => null };
const SEO = window.FichasSEO || {
  evaluate: () => null, evaluateBatch: () => ({ items: [], summary: { total: 0, evaluados: 0, byStatus: { critico: 0, revisar: 0, pendiente: 0, listo: 0, sin_evaluar: 0 }, average: null, min: null, max: null } }),
  explainScore: () => null, STATUS_LABEL: {}
};
const Content = window.FichasContent || {
  evaluate: () => null, evaluateBatch: () => ({ items: [], summary: { total: 0, evaluados: 0, byStatus: { critico: 0, revisar: 0, listo: 0, sin_evaluar: 0 }, average: null } }),
  explainScore: () => null, STATUS_LABEL: {}
};
const MagentoReadiness = window.FichasMagentoReadiness || {
  evaluate: () => null, evaluateBatch: () => ({ items: [], summary: { total: 0, ready: 0, readyWithWarnings: 0, blocked: 0, exportables: 0, average: null } }), STATE_LABEL: {}
};
const Score360 = window.FichasScore360 || {
  compute: () => null, summarize: () => ({ total: 0, average: null, health: null, seo: null, content: null, magento: null, blocked: 0, withWarnings: 0, ready: 0, bands: {} }),
  snapshot: () => ({}), appendHistory: h => h || [], isCritical360: () => false, KEYS: [], WEIGHTS: {}, BAND_LABEL: {}, FORMULA: ''
};
const UX = window.FichasUX || {
  safeText: (x, f) => (typeof x === 'string' && x) || f || '', friendlyError: (e, a) => ({ message: `No se pudo ${a || 'completar la acción'}. Intenta nuevamente.`, technical: '' }),
  makeMemo: (sig, fn) => ({ stats: { hits: 0, misses: 0 }, get: (...a) => fn(...a), reset() {} }),
  deriveStatus: () => ({ key: 'BORRADOR', label: 'BORRADOR', icon: '✎', tone: 'info', why: '' }), stepOf: () => [], summaryCounts: () => ({ blockers: 0, attention: 0, errors: 0, improvements: 0, total: 0 }),
  attentionText: () => '', nextBestAction: () => ({ kind: 'listo', texto: '', button: null }), fieldStates: () => ({}), usageOf: () => ({ items: [], used: [] }), usageText: () => '',
  originOf: () => ({ text: 'captura manual', source: 'manual', normalized: null }), titleKeysOf: () => [], metaKeysOf: () => [], effectiveSave: () => ({ key: 'sin_cambios', icon: '○', label: 'Sin cambios pendientes' }),
  itemSig: () => '', isApproved: () => false, recordChange: l => l, contextAlerts: () => [], isUxFilter: () => false, passUx: () => true, targetFor: () => null,
  PRIMARY_FILTERS: { todos: 'Todos' }, MORE_FILTERS: {}, bucketOf: () => '', CLASS_LABEL: {}, STATUS: {}, hash: () => '0'
};
const Rules = window.FichasRules || { buildRulesDoc: () => ({ html: '<p>El módulo de reglas (rules.js) no se cargó.</p>', hash: '', version: '', generated: '' }) };
const Connector = window.FichasConnector || {
  readGoogleSheets: async () => { throw new Error('El módulo de conectores (connector.js) no se cargó.'); },
  readRest: async () => { throw new Error('El módulo de conectores (connector.js) no se cargó.'); },
  prepareRecords: () => [],
};
const AI = window.FichasAI || {
  KEY_STORAGE: 'cohere_api_key_local', DEFAULT_MODEL: '', DEFAULT_ASSISTANT_MODEL: '', DEFAULT_VISION_MODEL: '', MAX_IMAGES: 3, BATCH: 15,
  fitSize: (w, h) => ({ w, h }),
  visionExtract: async () => { throw new Error('El módulo de IA (ai.js) no se cargó.'); },
  aiExtract: async () => { throw new Error('El módulo de IA (ai.js) no se cargó.'); },
  assistantAnswer: async () => { throw new Error('El módulo de IA (ai.js) no se cargó.'); }
};

/* ---------- UI ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => {
  if (s == null) return '';
  if (typeof s === 'number' && !Number.isFinite(s)) return '';
  if (typeof s === 'object' && !Array.isArray(s)) return '';
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
};

const store = {
  get(k, d) { try { const x = localStorage.getItem(k); return x ? JSON.parse(x) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};

/* Persistencia defensiva: localStorage sigue siendo la fuente primaria, pero
 * guardamos un espejo en IndexedDB cuando el navegador lo permite. Esto evita
 * perder el lote en navegadores móviles que restringen localStorage.
 */
const PERSIST_DB='fichas-catalogo-v1';
const PERSIST_STORE='state';
function idbAvailable(){ return typeof indexedDB !== 'undefined'; }
function idbOpen(){ return new Promise((resolve,reject)=>{ if(!idbAvailable()) return reject(new Error('indexeddb_unavailable')); const r=indexedDB.open(PERSIST_DB,1); r.onupgradeneeded=()=>r.result.createObjectStore(PERSIST_STORE); r.onsuccess=()=>resolve(r.result); r.onerror=()=>reject(r.error||new Error('indexeddb_open')); }); }
async function idbSet(k,v){ try { const db=await idbOpen(); await new Promise((res,rej)=>{ const tx=db.transaction(PERSIST_STORE,'readwrite'); tx.objectStore(PERSIST_STORE).put(v,k); tx.oncomplete=res; tx.onerror=()=>rej(tx.error); }); db.close(); } catch(_) {} }
async function idbGet(k){ try { const db=await idbOpen(); const v=await new Promise((res,rej)=>{ const tx=db.transaction(PERSIST_STORE,'readonly'); const q=tx.objectStore(PERSIST_STORE).get(k); q.onsuccess=()=>res(q.result); q.onerror=()=>rej(q.error); }); db.close(); return v; } catch(_) { return undefined; } }
/* Estado de guardado visible (Guardado / Guardando / Error al guardar). Un guardado correcto limpia un error anterior. */
let pendingSaves = 0;
const saveInfo = { raw: 'sin_cambios', at: null };
function persist(k, v) {
  const ok = store.set(k, v);
  if (!ok) { saveInfo.raw = 'error'; }
  else {
    pendingSaves++; saveInfo.raw = 'guardando';
    idbSet(k, v).then(() => {}, () => {}).then(() => { pendingSaves--; if (!pendingSaves && saveInfo.raw === 'guardando') { saveInfo.raw = 'guardado'; saveInfo.at = Date.now(); } renderSaveState(); });
  }
  renderSaveState();
  if (ok && typeof cloudChanged === 'function') cloudChanged(k);
  return ok;
}
async function hydratePersistentState(){
  const lot=await idbGet('fichas.lote.v1');
  if(Array.isArray(lot) && lot.length && (!Array.isArray(state.lote) || !state.lote.length)){ state.lote=lot; persist('fichas.lote.v1',lot); }
  const cat=await idbGet('fichas.catalog.v1');
  if(cat && Array.isArray(cat.entries) && cat.entries.length && !state.catalog.entries.length){ state.catalog=Catalog.normalize(cat); persist('fichas.catalog.v1',state.catalog); }
  const cls=await idbGet('fichas.clasif.v1');
  if(cls && Array.isArray(cls.rows) && cls.rows.length && !state.clasif.rows.length){ state.clasif=Clasif.normalize(cls); persist('fichas.clasif.v1',state.clasif); renderClasif(); }
  const audit=await idbGet('fichas.audit.v1');
  if(Array.isArray(audit) && audit.length && (!Array.isArray(state.audit) || !state.audit.length)){ state.audit=audit; persist('fichas.audit.v1',audit); }
  catalogSync(state.lote.filter(x => x.sku));
  renderCatalog();
  renderLote();
  renderPersistenceStatus();
}
const state = {
  sel: new Set(), offView: {}, loteQ: '', loteImpl: 'todos', loteFrom: '', loteTo: '', loteSort: (() => { try { return localStorage.getItem('fichas.sort') || 'nuevos'; } catch (_) { return 'nuevos'; } })(), loteGroup: false, loteGroupOpen: {}, catFilter: 'todos', catQ: '', catPage: 0, catOpen: new Set(), catDrawer: '', catInboxAll: false, lotePage: 0, lotePageSize: 25, loteDrawer: '', dens: (() => { try { return localStorage.getItem('fichas.dens') || 'compact'; } catch (_) { return 'compact'; } })(), bellTab: '', kAuto: [], kAutoSig: '', bulkUndo: null, loteFam: 'todos', famView: null, famDismissed: new Set((() => { const l = store.get('fichas.fam.dismissed.v1', []); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; })()), bulkDismissed: new Set((() => { const l = store.get('fichas.bulk.dismissed.v1', []); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; })()), ksugById: new Map(),
  cat: 'med', v: {}, sku: '', img: '', tab: 'titulo', mgView: 'preview',
  lote: store.get('fichas.lote.v1', []),
  catalog: Catalog.normalize(store.get('fichas.catalog.v1', null)),
  mtShort: false,
  clasif: Clasif.normalize(store.get('fichas.clasif.v1', null)),
  keepText: store.get('fichas.keep.v1', 'GNC, OMRON, GSK'),
  chgOpen: false, out: null,
  aiFlags: {}, aiSuggest: [], asst: [], aiModel: store.get('fichas.aimodel.v1', ''), aiAsstModel: store.get('fichas.aiasstmodel.v1', ''), aiLimit: store.get('fichas.ailimit.v1', 1000), aiVisionModel: store.get('fichas.aivisionmodel.v1', ''), photos: [], imgResult: null,
  loteFilter: 'todos', loteShown: 50, bulk: null, bulkText: '', bulkName: '', meta: null, exp: null, metaEditCat: 'med', seo: null, seoOpen: {}, eval: null, evalOpen: {}, s360History: store.get('fichas.score360.v1', []), anomalies: [], audit: store.get('fichas.audit.v1', []),
  logo: store.get('fichas.logo.v1', null)
};
{
  const m = store.get('fichas.meta.v2', null), d = defMeta();
  state.meta = m ? { ...d, ...m, cats: Object.fromEntries(Object.keys(d.cats).map(id => [id, { ...d.cats[id], ...((m.cats || {})[id] || {}) }])) } : d;
  migrateMeta(state.meta);
  state.exp = { ...defExp(), ...(store.get('fichas.exp.v2', null) || {}) };
  state.mc = { incF: false, incIA: false, fmt: 'txt', ...(store.get('fichas.mc.v1', null) || {}) };
  state.plat = 'magento';
  state.cats = store.get('fichas.categorias.v1', []);
  if (!Array.isArray(state.cats)) state.cats = [];
  state.cg = { id: '', nombre: '', padre: '', descriptor: '', tipo: 'otro', incluye: '', kws: '', subs: '' }; state.cgManual = false; state.cgOpen = true; state.cgFilter = 'todas';
  state.dic = { marcas: '', principios: '', labs: '', pos: false, ...(store.get('fichas.dic.v1', null) || {}) };
}
Object.assign(state, { dirty: false, changes: [], fOpen: {}, histOpen: false, loteOpen: new Set(), gotos: [], metaRev: 0, _baseSig: '', _prevV: {}, _lastAssess: null, _assessKey: '' });
const keepSet = () => new Set(String(state.keepText).split(/[,\s]+/).map(s => s.trim().toLowerCase()).filter(Boolean));
const hasAny = c => c.fields.some(fd => fd.type !== 'select' && (state.v[fd.key] || '').trim());

let toastTimer;
function toast(msg, kind) {
  const t = $('#toast');
  t.textContent = UX.safeText(msg, 'Listo.'); t.dataset.kind = kind || 'info';
  t.setAttribute('role', kind === 'error' ? 'alert' : 'status'); t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, kind === 'error' ? 6000 : 2400);
}
const notify = (msg, kind) => toast(msg, kind || 'ok');
function announce(msg) { const el = $('#ux-live'); if (el) { el.textContent = ''; setTimeout(() => { el.textContent = UX.safeText(msg, ''); }, 30); } }
/* Confirmación accesible para acciones destructivas: el foco inicia en «Cancelar» y Escape cancela. */
function confirmDialog(o) {
  return new Promise(resolve => {
    const prev = document.activeElement;
    const id = 'cdlg-' + Math.random().toString(36).slice(2, 7);
    const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'confirm-dlg';
    scrim.innerHTML = `<div class="cdlg" role="alertdialog" aria-modal="true" aria-labelledby="${id}-t" aria-describedby="${id}-d"><h3 id="${id}-t">${esc(o.title)}</h3><p id="${id}-d">${esc(o.message)}</p><div class="actions"><button type="button" class="btn" data-cd="no">${esc(o.cancelLabel || 'Cancelar')}</button><button type="button" class="btn ${o.danger ? 'btn--danger' : 'btn--primary'}" data-cd="yes">${esc(o.confirmLabel || 'Confirmar')}</button></div></div>`;
    document.body.appendChild(scrim);
    const done = v => { document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } resolve(v); };
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); done(false); }
      else if (e.key === 'Tab') { const b = [...scrim.querySelectorAll('button')]; const i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
    }
    document.addEventListener('keydown', onKey, true);
    scrim.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-cd]'); if (b) done(b.dataset.cd === 'yes'); else if (e.target === scrim) done(false); });
    scrim.querySelector('[data-cd="no"]').focus();
  });
}
/* Un botón con trabajo asíncrono: evita el doble clic, marca aria-busy y convierte cualquier error en un mensaje comprensible. */
async function withBusy(btn, fn, failMsg) {
  if (btn && btn.dataset.busy === '1') return undefined;
  if (btn) { btn.dataset.busy = '1'; btn.setAttribute('aria-busy', 'true'); }
  try { return await fn(); }
  catch (e) { if (window.console) console.error(e); notify(UX.friendlyError(e, failMsg).message, 'error'); return undefined; }
  finally { if (btn) { delete btn.dataset.busy; btn.removeAttribute('aria-busy'); } }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;opacity:.01;top:0;left:0;width:1px;height:1px';
  document.body.appendChild(ta); ta.focus(); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) {}
  ta.remove();
  return ok;
}
function manualCopyDialog(text, title='Texto para copiar') {
  const old=$('#copy-fallback'); if(old) old.remove();
  const box=document.createElement('div'); box.id='copy-fallback'; box.className='copy-fallback';
  box.innerHTML=`<div class="copy-fallback__box" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p class="hint">El navegador bloqueó la copia automática. Pulsa «Seleccionar todo» y luego Copiar.</p><textarea readonly></textarea><div class="actions"><button class="btn btn--primary" data-copy-select>Seleccionar todo</button><button class="btn btn--quiet" data-copy-close>Cerrar</button></div></div>`;
  document.body.appendChild(box); const ta=box.querySelector('textarea'); ta.value=text;
  box.addEventListener('click',e=>{ if(e.target.dataset.copyClose!==undefined) box.remove(); if(e.target.dataset.copySelect!==undefined){ ta.focus(); ta.select(); try{ ta.setSelectionRange(0,ta.value.length); }catch(_){} } });
  ta.focus(); ta.select();
}
async function copyText(text, msg) {
  let ok = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await Promise.race([
        navigator.clipboard.writeText(String(text)),
        new Promise((_, reject) => setTimeout(() => reject(new Error('clipboard_timeout')), 1200))
      ]);
      ok = true;
    }
  } catch (e) {}
  if(!ok) ok = fallbackCopy(text);
  if(ok) notify(msg, 'ok'); else manualCopyDialog(text, msg);
  return ok;
}


/* Formulario */
function renderCats() {
  $('#cats').innerHTML = Object.entries(CATS).map(([id, c]) =>
    `<label class="pill"><input type="radio" name="cat" value="${id}" ${id === state.cat ? 'checked' : ''}><span>${c.emoji} ${esc(c.name)}</span></label>`).join('');
}
let catOpen = false;
function renderCatStep() {
  const c = CATS[state.cat];
  $('#catstep-current').innerHTML = `${c.emoji} ${esc(c.name)}`;
  $('#catstep').classList.toggle('catstep--open', catOpen);
  $('#catstep-summary').setAttribute('aria-expanded', String(catOpen));
}
const unconfirmed = ai => Object.values(ai || {}).some(v => v === 'sugerido' || v === 'imagen');
const aiBadge = k => state.aiFlags[k] === 'imagen'
  ? '<span class="ai-badge ai-badge--sug" title="Leído de una foto por IA. Verifícalo con el empaque. Al editar el dato, la marca desaparece.">IA foto</span>'
  : state.aiFlags[k] === 'sugerido'
  ? '<span class="ai-badge ai-badge--sug" title="Sugerido por IA. Verifícalo con el empaque. Al editar el dato, la marca desaparece.">IA sugerido</span>'
  : state.aiFlags[k] === 'extraido' ? '<span class="ai-badge ai-badge--ext" title="Extraído del texto y verificado por la herramienta.">IA extraído</span>' : '';
function fieldHTML(fd) {
  const val = state.v[fd.key] || '';
  const label = `<label for="f-${fd.key}">${esc(fd.label)}${fd.req ? '<span class="req" title="Requerido por la estructura">*</span>' : ''}${aiBadge(fd.key)}</label>`;
  let ctl;
  const desc = ` aria-describedby="fm-${fd.key}${fd.hint ? ' hint-' + fd.key : ''}"`;
  if (fd.type === 'select') {
    ctl = `<select id="f-${fd.key}" data-key="${fd.key}">${fd.opts.map(([v, l]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  } else if (fd.type === 'area') {
    ctl = `<textarea id="f-${fd.key}" data-key="${fd.key}"${desc} rows="${fd.rows || 2}" placeholder="${esc(fd.ph || '')}">${esc(val)}</textarea>`;
  } else {
    const dl = fd.sug && fd.sug.length ? ` list="dl-${fd.key}"` : '';
    ctl = `<input type="text" id="f-${fd.key}" data-key="${fd.key}"${desc}${dl} value="${esc(val)}" placeholder="${esc(fd.ph || '')}" autocomplete="off">` + (dl ? `<datalist id="dl-${fd.key}">${fd.sug.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist>` : '');
  }
  const areaAi = fd.key === 'area' ? `<div class="area-ai"><button type="button" class="btn btn--quiet" id="area-ai">Sugerir con IA</button><div id="area-ai-out" aria-live="polite"></div></div>` : '';
  return `<div class="field">${label}${ctl}${fd.hint ? `<p class="hint" id="hint-${fd.key}">${esc(fd.hint)}</p>` : ''}${areaAi}<div class="fmeta" id="fm-${fd.key}"></div></div>`;
}
function renderForm() {
  const c = CATS[state.cat];
  renderCatStep();
  const a = c.fields.filter(x => x.g !== 'd' && x.g !== 'i'), b = c.fields.filter(x => x.g === 'd'), internal = c.fields.filter(x => x.g === 'i');
  $('#form').innerHTML =
    `<p class="legend"><span class="req">*</span> Requerido por la estructura de la categoría.</p>` +
    a.map(fieldHTML).join('') +
    `<details class="more" open><summary>Datos para las descripciones</summary>${b.map(fieldHTML).join('')}</details>` +
    (internal.length ? `<details class="more" id="internal-fields"${internal.some(fd => state.v[fd.key]) || state.areaSuggest ? ' open' : ''}><summary>Datos internos (no salen en la ficha, en el CSV ni en Magento)</summary>${internal.map(fieldHTML).join('')}<p class="hint" id="clasif-note" aria-live="polite"></p></details>` : '');
  $('#sku').value = state.sku;
  $('#img').value = state.img;
  renderAreaSuggest();
}

/* Resultado */
function noteList(cls, head, items, why) {
  return `<div class="note ${cls}"><p><strong>${head}</strong>${why ? ` <button class="linkbtn why" data-why="${why}">¿Por qué?</button>` : ''}</p><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
}
function renderQuality(r) {
  const report = Quality.audit(state.cat, state.v, { source: 'manual' });
  const c = report.counts;
  const cls = report.status === 'listo' ? 'note--ok' : report.status === 'critico' ? 'note--bad' : 'note--warn';
  const label = report.status === 'listo' ? 'Calidad lista' : report.status === 'critico' ? 'Calidad crítica' : 'Calidad: revisar';
  const details = report.issues.slice(0, 8).map(x => `<li><strong>${esc(x.field || 'Registro')}:</strong> ${esc(x.message)}</li>`).join('');
  return `<div class="note ${cls} quality-box"><p><strong>${label}</strong> · ${c.error} errores · ${c.warning} avisos · ${c.info} informativos</p>${details ? `<details><summary>Ver hallazgos (${report.issues.length})</summary><ul>${details}</ul>${report.issues.length > 8 ? `<p class="hint">Se muestran los primeros 8 hallazgos.</p>` : ''}</details>` : '<p class="hint">No hay hallazgos de calidad.</p>'}</div>`;
}
function renderAlerts(r) {
  const parts = [renderQuality(r)];
  const L = lint(r.c, state.v);
  if (L.claim.length) parts.push(noteList('note--bad', 'Claims prohibidos en los datos de entrada', L.claim.map(x => `«${esc(x.term)}» en ${esc(x.field)}`), 'claim'));
  if (L.vacio.length) parts.push(noteList('note--warn', 'Lenguaje subjetivo o superlativo', L.vacio.map(x => `«${esc(x.term)}» en ${esc(x.field)}`), 'vacio'));
  if (L.amber.length) parts.push(noteList('note--warn', 'Claims que requieren validación explícita en la ficha', L.amber.map(x => `«${esc(x.term)}» en ${esc(x.field)}`), 'amber'));
  if (L.med && L.med.length) parts.push(noteList('note--warn', 'Términos de acción medicinal. La norma de cosméticos prohíbe atribuir acciones de medicamentos', L.med.map(x => `«${esc(x.term)}» en ${esc(x.field)}`), 'med'));
  if (L.check && L.check.length) parts.push(noteList('note--warn', 'Revisar datos', L.check.map(x => esc(x)), 'check'));
  if (dupBrand(r)) parts.push(noteList('note--warn', 'Información duplicada', ['La marca aparece más de una vez en el título.'], 'dup'));
  if (r.vt.changes.length) {
    parts.push(`<details class="plain" id="chg" ${state.chgOpen ? 'open' : ''}><summary>Ajustes automáticos (${r.vt.changes.length})</summary><dl class="comp">${r.vt.changes.map(x => `<dt>${esc(x.label)}</dt><dd>${esc(x.from)} → ${esc(x.to)}</dd>`).join('')}</dl></details>`);
  }
  $('#alerts').innerHTML = parts.join('');
}
function panelTitle(r) {
  const t = r.title;
  const strip = t.segs.map(s => {
    if (s.state === 'missing') return `<div class="seg seg--missing"><div class="seg-text">Falta dato</div><div class="seg-label">${esc(s.label)}</div></div>`;
    return `<div class="seg ${s.state === 'partial' ? 'seg--partial' : ''}"><div class="seg-text">${esc(s.text)}</div><div class="seg-label">${esc(s.label)}</div>${s.omitted && s.omitted.length ? `<div class="seg-label">Omitido por repetirse: ${esc(s.omitted.join(', '))}</div>` : ''}${s.missing.length ? `<div class="seg-flag">Falta: ${esc(s.missing.join(', '))}</div>` : ''}</div>`;
  }).join('');
  const comps = t.segs.flatMap(s => s.parts).map(p =>
    `<dt>${esc(p.label)}</dt><dd class="${p.value ? '' : (p.req ? 'empty' : 'opt')}">${p.value ? esc(p.value) : (p.req ? '[Vacío]' : '[Vacío] opcional')}</dd>`).join('');
  const analysis = t.missing.length
    ? `<div class="note note--warn"><p><strong>Datos que hicieron falta para que la ficha esté al 100%:</strong> ${esc(t.missing.join(', '))}. <button class="linkbtn why" data-why="faltantes">¿Por qué?</button></p></div>`
    : `<div class="note note--ok"><p><strong>No hicieron falta datos.</strong></p></div>`;
  const len = t.title.length;
  return `
    <div class="strip">${strip}</div>
    <div class="final">
      ${t.title ? `<div class="final-text">${esc(t.title)}</div>` : `<div class="empty-final">El título aparece aquí cuando captures los datos.</div>`}
      <div class="final-meta"><span>${len} caracteres${len > TITLE_MAX ? `. Supera los ${TITLE_MAX} y Merchant Center puede truncarlo.` : ''}</span>
      <button class="btn btn--primary" data-copy="title" ${t.title ? '' : 'disabled'}>Copiar título</button></div>
    </div>
    <h3>Componentes de la estructura</h3><dl class="comp">${comps}</dl>
    <h3>Análisis de datos faltantes</h3>${analysis}`;
}
function panelMC(r) {
  const m = r.mc, rg = r.c.range;
  const inRange = rg ? (m.words >= rg[0] && m.words <= rg[1]) : null;
  return `
    ${m.omitted.length ? `<div class="note note--info"><p><strong>Omitido por falta de datos:</strong> ${esc(m.omitted.join(', '))}. No se agrega relleno.</p></div>` : ''}
    ${(m.dropped || []).length ? `<div class="note note--info"><p><strong>No cupo en ${rg ? rg[1] : ''} palabras:</strong> ${esc(m.dropped.join(', '))}. Sigue completo en la ficha de Magento.</p></div>` : ''}
    <div class="desc">${esc(m.text)}</div>
    <div class="meta-row">
      <span>${m.words} palabras${rg ? ` <span class="${inRange ? 'count-ok' : 'count-off'}">(rango ${rg[0]} a ${rg[1]})</span>` : ''}</span>
      <button class="btn btn--primary" data-copy="mc">Copiar descripción</button>
    </div>`;
}
/* Aviso permanente del interruptor de esquemas (JSON-LD): siempre dice si está activado y qué se agregó. */
function schemaNote(g) {
  if (state.meta.jsonld === false) return `<div class="note note--info"><p><strong>Interruptor de esquema (JSON-LD) apagado.</strong> El HTML sale sin datos estructurados. Se enciende en Ajustes.</p></div>`;
  const tipos = (g.jsonld || []).map(x => x['@type']);
  return `<div class="note note--warn"><p><strong>Interruptor de esquema (JSON-LD) activado.</strong> ${tipos.length ? `Este HTML termina con ${tipos.length === 1 ? 'un bloque' : tipos.length + ' bloques'} &lt;script type="application/ld+json"&gt; (${esc(tipos.join(' y '))}). No se ven en la vista previa, pero sí en «Código HTML», en «Copiar HTML» y en el CSV de Magento.` : 'Esta ficha no tiene datos suficientes para generar un bloque.'} Los datos no están aprobados por Regulatorio de FESA. Se apaga en Ajustes.</p></div>`;
}
function panelMg(r) {
  const g = r.mg;
  if (g.blocked) {
    return `<div class="note note--bad"><p><strong>No se generó el HTML.</strong> Falta información obligatoria: <button class="linkbtn why" data-why="mgblocked">¿Por qué?</button></p><ul>${g.blocked.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <p class="hint">Completa esos datos y el HTML se genera solo.</p>`;
  }
  return `
    ${(g.retenidos || []).length ? `<div class="note note--warn"><p><strong>Guardado, pero no publicado:</strong> ${esc(g.retenidos.map(x => x.label).join(', '))}. ${g.fuente === 'rechazado' ? 'Decidiste no publicarlo.' : 'Nadie ha confirmado que venga del empaque (en medicamentos, que sea OTC).'} El texto sigue en la ficha; confírmalo en el campo interno de la ficha para publicarlo.</p></div>` : ''}
    ${(g.avisos || []).map(a => `<div class="note note--warn"><p><strong>Revisa antes de exportar.</strong> ${esc(a)}</p></div>`).join('')}
    ${schemaNote(g)}
    ${g.omitted.length ? `<div class="note note--info"><p><strong>Líneas omitidas por falta de datos:</strong> ${esc(g.omitted.join(', '))}.</p></div>` : ''}
    ${r.c.id === 'med' && r.vm.v.receta === 'no' ? `<div class="note note--info"><p>Se omitió la frase de receta médica porque declaraste que el producto no la requiere.</p></div>` : ''}
    <div class="seg-toggle" role="group" aria-label="Vista">
      <button data-mgview="preview" aria-pressed="${state.mgView === 'preview'}">Vista previa</button>
      <button data-mgview="code" aria-pressed="${state.mgView === 'code'}">Código HTML</button>
    </div>
    ${state.mgView === 'preview' ? `<div class="preview">${g.html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')}</div>` : `<pre class="code"><code>${esc(g.html)}</code></pre>`}
    <div class="meta-lines">
      <p>Categoría detectada: <strong>${esc(g.meta.categoria)}</strong></p>
      <p>Requiere receta médica: <strong>${esc(g.meta.receta)}</strong></p>
    </div>
    <div class="meta-row"><span>${g.html.length} caracteres</span>
      <span class="btn-group"><button class="btn" data-copy="mgfull">Copiar con metadatos</button><button class="btn btn--primary" data-copy="mg">Copiar HTML</button></span></div>`;
}
function renderOutputs() {
  const c = CATS[state.cat];
  trackChanges();
  state.gotos = [];
  const r = computeFor(state.cat, state.v, keepSet(), state.meta, { mtShort: state.mtShort });
  state.out = r;
  updateNavAvailability();
  if (!hasAny(c)) {
    state.eval = null; state.seo = null;
    $('#alerts').innerHTML = '';
    const empty = `<p class="empty-state">Captura los datos del producto para ver el resultado. Empieza por la marca.</p>`;
    $('#panel-titulo').innerHTML = empty; $('#panel-mc').innerHTML = empty; $('#panel-mg').innerHTML = empty; $('#panel-meta').innerHTML = empty;
    if ($('#panel-eval')) $('#panel-eval').innerHTML = empty;
    renderUxChrome();
    return;
  }
  renderAlerts(r);
  $('#panel-titulo').innerHTML = panelTitle(r);
  $('#panel-mc').innerHTML = panelMC(r);
  $('#panel-mg').innerHTML = panelMg(r);
  state.seo = SEO.evaluate({ cat: state.cat, v: state.v, sku: state.sku, img: state.img, ai: state.aiFlags }, { keep: keepSet(), metaCfg: state.meta, res: r });
  $('#panel-meta').innerHTML = panelSeo(state.seo) + panelMeta(r);
  renderEvalPanel(r);
  renderUxChrome();
  scheduleKnowledgeAssess();
}
/* Una sola evaluación por cambio: el memo evita recalcular si los datos, la meta, la lista de marcas y las opciones no cambiaron. */
const currentMemo = UX.makeMemo(
  (r, it) => JSON.stringify([it.cat, it.v, it.sku, it.img, it.ai, state.keepText, state.metaRev, state.exp, state.kIssSig]),
  (r, it, seo) => {
    const keep = keepSet();
    const e = evalItem(it, keep, r);
    const content = Content.evaluate(it, { keep, metaCfg: state.meta, res: r });
    const magento = MagentoReadiness.evaluate(it, { keep, metaCfg: state.meta, res: r, exp: expForReadiness() });
    return { health: e.health, quality: e.quality, seo, content, magento, s360: assessItem(it, e, r, seo, content, magento) };
  });
function renderEvalPanel(r) {
  const box = $('#panel-eval');
  if (!box) return;
  try {
    const item = { cat: state.cat, v: state.v, sku: state.sku, img: state.img, ai: state.aiFlags };
    state.eval = currentMemo.get(r, item, state.seo);
    box.innerHTML = panelEval(state.eval);
  } catch (err) {
    state.eval = null;
    box.innerHTML = '<p class="hint">No se pudo calcular la evaluación de este producto. Revisa los datos e intenta de nuevo.</p>';
    if (window.console) console.error(err);
  }
}
function setTab(t) {
  state.tab = t;
  $$('.tab').forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  const curNav = document.querySelector('#mainnav [aria-current="true"]');
  if (curNav && (curNav.dataset.nav === 'validacion' || curNav.dataset.nav === 'contenido')) setNav(t === 'eval' ? 'validacion' : 'contenido');
  $('#panel-titulo').hidden = t !== 'titulo';
  $('#panel-mc').hidden = t !== 'mc';
  $('#panel-mg').hidden = t !== 'mg';
  $('#panel-meta').hidden = t !== 'meta';
  if ($('#panel-eval')) $('#panel-eval').hidden = t !== 'eval';
}

/* Lote */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const FILTERS = { todos: 'Todos', completos: 'Datos completos', faltantes: 'Con datos faltantes', bloqueados: 'Descripción Magento bloqueada', lenguaje: 'Revisar lenguaje', calidad: 'Calidad por revisar', anomalías: 'Anomalías', ia: 'IA sin confirmar', mt_largo: 'Meta title sobre el límite', seo_critico: 'SEO crítico', seo_revisar: 'SEO por revisar', seo_pendiente: 'SEO pendiente', seo_sin_evaluar: 'SEO sin evaluar', c360_critico: '360 crítico', contenido_critico: 'Contenido crítico', mag_bloqueado: 'Magento bloqueado', mag_listo: 'Magento listo', mag_advertencias: 'Magento listo con advertencias' };
function statusOf(r) {
  if (r.mg.blocked) return ['bad', 'Magento bloqueado'];
  if (r.title.missing.length) return ['warn', `Faltan ${r.title.missing.length} datos`];
  return ['ok', 'Completo'];
}
function evalItem(it, keep, resIn) {
  const res = resIn || computeFor(it.cat, it.v, keep, state.meta, { mtShort: !!it.mtShort, famVar: it.famVar });
  const L = lint(res.c, it.v);
  const sourceMap = Anomalies.sourceMapFor(it);
  const quality = Quality.audit(it.cat, it.v, { sourceMap, provenanceMap: it.provenance || {}, leftover: it.note ? String(it.note).split(/\s+/) : [] });
  const canonical = Canonical.canonicalize(it, res, quality, it.provenance || {}, []);
  const health = Health.scoreReport(quality, canonical);
  return { res, tag: statusOf(res), lang: langCount(L), ia: unconfirmed(it.ai), quality, canonical, health };
}
const tagsHTML = e => `<span class="tag tag--${e.tag[0]}">${esc(e.tag[1])}</span>` + (e.quality.status !== 'listo' ? ` <span class="tag tag--${e.quality.status === 'critico' ? 'bad' : 'warn'}">${qualityText(e.quality.counts)}</span>` : '') + (e.lang ? ` <span class="tag tag--warn">Revisar lenguaje</span>` : '') + (e.ia ? ` <span class="tag tag--ai">IA sin confirmar</span>` : '') + (e.canonical?.schema ? ` <span class="tag tag--quiet" title="Modelo canónico ${esc(e.canonical.version || '')}">Modelo canónico</span>` : '');
/* Productos que se ven: el filtro de estado, la búsqueda por SKU o nombre (sin importar mayúsculas ni acentos) y el orden elegido.
 * «Más nuevos» es el orden en que se agregaron: el último agregado va primero. */
const loteFold = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/* Eventos de la trazabilidad con nombre legible; los que no se conocen se muestran sin guiones bajos y en minúsculas normales. */
const AUDIT_LABEL = { producto_agregado: 'Producto agregado', producto_actualizado: 'Producto actualizado', producto_eliminado: 'Producto eliminado', familia_confirmada: 'Familia de productos confirmada', familia_producto_retirado: 'Producto sacado de su familia', familia_deshecha: 'Familia de productos deshecha', producto_aprobado: 'Producto aprobado', aprobacion_retirada: 'Aprobación retirada', producto_agregado_masivo: 'Producto agregado por carga masiva', producto_actualizado_masivo: 'Producto actualizado por carga masiva', cambio_masivo: 'Cambio masivo', cambio_masivo_deshecho: 'Cambio masivo deshecho', lote_vaciado: 'Productos vaciados', respaldo_cargado: 'Respaldo cargado', ia_confirmada: 'Datos de IA confirmados', area_aplicada_desde_ia: 'Área aplicada desde IA', clasificacion_desde_diccionario: 'Clasificación desde el diccionario', clasificacion_verificada: 'Clasificación verificada', complemento_vinculado: 'Complemento vinculado', complemento_desvinculado: 'Complemento desvinculado', integration_import: 'Importación desde un conector', KNOWLEDGE_CREATED: 'Conocimiento creado', KNOWLEDGE_UPDATED: 'Conocimiento actualizado', KNOWLEDGE_CONFIRMED: 'Conocimiento confirmado', KNOWLEDGE_REJECTED: 'Conocimiento rechazado', KNOWLEDGE_CONFLICT: 'Conflicto de conocimiento', KNOWLEDGE_SUGGESTION: 'Sugerencia de conocimiento', AUTO_CORRECTION: 'Corrección automática', MANUAL_CORRECTION: 'Corrección manual' };
const auditLabel = a => AUDIT_LABEL[a] || (String(a || '').replaceAll('_', ' ').toLowerCase().replace(/^./, c => c.toUpperCase()));
const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
/* Iconos de línea (un solo trazo y tamaño) para las categorías de la tabla. */
const CAT_ICON = (() => {
  const p = d => `<svg class="ico" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    med: p('<path d="M10.5 3.5a4 4 0 0 1 5.7 5.7l-7 7a4 4 0 0 1-5.7-5.7z"/><path d="M7 7l5.5 5.5"/>'),
    dis: p('<path d="M2.5 10h4l2-4.5 3 9 2-4.5h4"/>'),
    cos: p('<rect x="7" y="2.5" width="6" height="3" rx="1"/><path d="M6 8.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v7.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/>'),
    sup: p('<path d="M4 16c0-7 4-11 12-12 0 8-4 12-11 12z"/><path d="M4 16c3-4 5-6 8-8"/>'),
    beb: p('<path d="M10 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z"/>'),
    hig: p('<circle cx="7" cy="12.5" r="3"/><circle cx="13.5" cy="8" r="2"/><circle cx="14" cy="14.5" r="1.5"/>'),
    acc: p('<path d="M3 6l7-3 7 3v8l-7 3-7-3z"/><path d="M3 6l7 3 7-3M10 9v8"/>')
  };
})();
const catIcon = (id, fallback) => CAT_ICON[id] || fallback;
const qualityText = c => { const a = [c.error ? pl(c.error, 'error', 'errores') : '', c.warning ? pl(c.warning, 'aviso', 'avisos') : ''].filter(Boolean); return a.length ? `Calidad: ${a.join(' y ')}` : 'Calidad por revisar'; };
/* Marcas de carga: dónde ya está implementado cada SKU (con la fecha) y cuándo se creó. Son solo para control: no cambian datos ni la aprobación. */
const IMPL = { magento: 'Magento', merchant: 'Merchant Center' };
const dayOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayISO = () => dayOf(new Date());
const dmy = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
/* Día de creación (local, AAAA-MM-DD). Los productos anteriores a esta marca lo traen en su identificador, que empieza con la hora de creación. */
function createdOf(it) {
  if (it.createdAt) { const d = new Date(it.createdAt); if (!isNaN(d)) return dayOf(d); }
  const ms = /^[0-9a-z]{8}[0-9a-z]{4}$/.test(String(it.id || '')) ? parseInt(String(it.id).slice(0, 8), 36) : NaN;
  return ms > 1577836800000 && ms < 4102444800000 ? dayOf(new Date(ms)) : '';
}
const implTags = it => {
  const im = it.impl || {};
  const out = Object.entries(IMPL).filter(([k]) => im[k]).map(([k, l]) => ` <span class="tag tag--ok" title="${esc(l)}: cargado el ${esc(dmy(im[k]))}">${esc(l)} ✓ ${esc(dmy(im[k]).slice(0, 5))}</span>`);
  if (im.magentoOff) out.push(` <span class="tag" title="Deshabilitado para Magento desde el ${esc(dmy(im.magentoOff))}">Deshabilitado en Magento ${esc(dmy(im.magentoOff).slice(0, 5))}</span>`);
  return out.join('');
};
const LOTE_IMPL = { todos: 'Carga: todos', 'magento:no': 'Sin cargar en Magento', 'magento:si': 'Cargados en Magento', 'magento:off': 'Deshabilitados para Magento', 'merchant:no': 'Sin cargar en Merchant Center', 'merchant:si': 'Cargados en Merchant Center' };
const LOTE_SORTS = { nuevos: 'Más nuevos primero', antiguos: 'Más antiguos primero', az: 'Nombre A–Z', za: 'Nombre Z–A', sku: 'SKU A–Z' };
function visibleRows(all) {
  const words = loteFold(state.loteQ).trim().split(/\s+/).filter(Boolean);
  let rows = all.filter(x => passFilter(x.e, state.loteFilter));
  if (state.loteImpl !== 'todos') { const [k, w] = state.loteImpl.split(':'); rows = rows.filter(x => { const im = x.it.impl || {}; return w === 'off' ? !!im.magentoOff : w === 'si' ? !!im[k] : !im[k] && !(k === 'magento' && im.magentoOff); }); }
  if (state.famView) rows = rows.filter(x => state.famView.ids.has(x.it.id)); else if (state.loteFam === 'si') rows = rows.filter(x => !!x.it.familia); else if (state.loteFam === 'no') rows = rows.filter(x => !x.it.familia);
  if (state.loteFrom || state.loteTo) rows = rows.filter(x => { const d = createdOf(x.it); return d && (!state.loteFrom || d >= state.loteFrom) && (!state.loteTo || d <= state.loteTo); });
  if (words.length) rows = rows.filter(x => { const v = x.it.v || {}, t = loteFold([x.it.sku, x.e.res.title.title, v.marca, v.producto, v.tipo, v.componente, v.modelo, v.principio].filter(Boolean).join(' ')); return words.every(w => t.includes(w)); });
  const pos = new Map(state.lote.map((it, i) => [it.id, i])), name = x => loteFold(x.e.res.title.title || x.it.sku), cmp = (a, b) => a.localeCompare(b, 'es');
  const by = {
    nuevos: (a, b) => pos.get(b.it.id) - pos.get(a.it.id),
    antiguos: (a, b) => pos.get(a.it.id) - pos.get(b.it.id),
    az: (a, b) => cmp(name(a), name(b)) || pos.get(b.it.id) - pos.get(a.it.id),
    za: (a, b) => cmp(name(b), name(a)) || pos.get(b.it.id) - pos.get(a.it.id),
    sku: (a, b) => cmp(loteFold(a.it.sku), loteFold(b.it.sku)) || pos.get(b.it.id) - pos.get(a.it.id)
  };
  return rows.slice().sort(by[state.loteSort] || by.nuevos);
}
const passFilter = (e, f) => f === 'todos' || (UX.isUxFilter(f) && UX.passUx(e, f)) || (f === 'completos' && !e.res.title.missing.length) || (f === 'faltantes' && e.res.title.missing.length) || (f === 'bloqueados' && e.res.mg.blocked) || (f === 'lenguaje' && e.lang) || (f === 'calidad' && e.quality.status !== 'listo') || (f === 'anomalías' && state.anomalies.some(a => a.indexes.includes(e.__index))) || (f === 'mt_largo' && e.res.meta && e.res.meta.mt && e.res.meta.mt.over)|| (f === 'ia' && e.ia) || (f === 'seo_critico' && e.seo && e.seo.status === 'critico') || (f === 'seo_revisar' && e.seo && e.seo.status === 'revisar') || (f === 'seo_pendiente' && e.seo && e.seo.status === 'pendiente') || (f === 'seo_sin_evaluar' && (!e.seo || e.seo.status === 'sin_evaluar')) || (f === 'c360_critico' && Score360.isCritical360(e.s360)) || (f === 'contenido_critico' && e.content && e.content.status === 'critico') || (f === 'mag_bloqueado' && e.magento && e.magento.state === 'BLOCKED') || (f === 'mag_listo' && e.magento && e.magento.state === 'READY') || (f === 'mag_advertencias' && e.magento && e.magento.state === 'READY_WITH_WARNINGS');

/* Fase 9: Content, Magento Readiness y Score 360. Solo combinan resultados; no vuelven a validar los datos. */
const expForReadiness = () => (state.exp ? expOpts() : {});
function healthWithIssues(e) { return Object.assign({}, e.health, { issues: (e.quality && e.quality.issues) || [] }); }
function assessItem(item, e, res, seo, content, magento) {
  /* Conocimiento → Quality: las advertencias aprendidas se suman a las recomendaciones de Health; el Health Score no cambia. */
  const h = healthWithIssues(e); const extra = kIssuesFor(item); if (extra.length) h.issues = h.issues.concat(extra);
  return Score360.compute({ health: h, seo, content, magento }, { F: window.Fichas, cat: item.cat });
}
const kIssuesFor = item => (typeof kIssues === 'undefined') ? [] : (kIssues.get(item.id || '__form') || []);
/* Agrega e.content, e.magento y e.s360 a cada fila de `all` ({it, e}); e.res, e.health y e.seo ya existen. */
function attachAssessment(all, keep, anomalies) {
  const items = all.map(x => x.it), resList = all.map(x => x.e.res);
  const contentBatch = Content.evaluateBatch(items, { keep, metaCfg: state.meta, resList });
  const magBatch = MagentoReadiness.evaluateBatch(items, { keep, metaCfg: state.meta, exp: expForReadiness(), resList, anomalies });
  all.forEach((x, i) => {
    x.e.content = contentBatch.items[i] || null;
    x.e.magento = magBatch.items[i] || null;
    x.e.s360 = assessItem(x.it, x.e, x.e.res, x.e.seo, x.e.content, x.e.magento);
  });
  return { contentSum: contentBatch.summary, magSum: magBatch.summary, s360Sum: Score360.summarize(all.map(x => x.e.s360)) };
}
/* Caché: si el lote, la estructura de meta, las opciones y la lista de marcas no cambiaron, se reutiliza la evaluación completa.
 * Filtrar, mostrar más o expandir una fila no recalcula nada. */
const assessStats = { hits: 0, misses: 0 };
function assessLote() {
  const key = [state.lote.length, UX.hash(JSON.stringify(state.lote)), state.metaRev, state.keepText, JSON.stringify(state.exp), state.kRev].join('|');
  if (state._lastAssess && state._assessKey === key) { assessStats.hits++; attachUx(state._lastAssess.all); return state._lastAssess; }
  assessStats.misses++;
  const out = assessLoteFresh();
  state._lastAssess = out; state._assessKey = key;
  attachUx(out.all);
  return out;
}
const humanReviewOf = it => Object.keys(it.ai || {}).filter(k => (it.ai[k] === 'sugerido' || it.ai[k] === 'imagen') && String((it.v || {})[k] || '').trim());
function attachUx(all) {
  all.forEach(x => { x.e.ux = UX.deriveStatus(x.e, { hasData: true, saved: true, approved: UX.isApproved(state.audit, x.it), humanReview: humanReviewOf(x.it) }); });
}
function assessLoteFresh() {
  const keep = keepSet();
  const all = state.lote.map((it, index) => { const e = evalItem(it, keep); e.__index = index; return { it, e }; });
  const anomalies = Anomalies.detectBatch(state.lote, all.map(x => x.e));
  all.forEach(x => { x.e.health = Health.scoreReport(x.e.quality, x.e.canonical, anomalies.filter(a => a.indexes.includes(x.e.__index))); });
  const seoBatch = SEO.evaluateBatch(state.lote, { keep, metaCfg: state.meta, resList: all.map(x => x.e.res), anomalies });
  all.forEach((x, i) => { x.e.seo = seoBatch.items[i] || null; });
  return Object.assign({ all, anomalies, seoSum: seoBatch.summary }, attachAssessment(all, keep, anomalies));
}
function saveQualitySnapshot(context) {
  const reports = state.lote.length ? assessLote().all.map(x => x.e) : [];
  const entry = Health.snapshot(reports, context);
  state.qualityHistory = Health.appendHistory(state.qualityHistory, entry, 100);
  store.set('fichas.quality.v1', state.qualityHistory);
  /* Score 360: solo snapshots (máximo 100). Los scores se recalculan siempre desde los datos actuales. */
  try {
    const a = assessLote();
    if (!state.lote.length) return;
    state.s360History = Score360.appendHistory(state.s360History, Score360.snapshot(a.all.map(x => x.e.s360), context), 100);
    store.set('fichas.score360.v1', state.s360History);
  } catch (_) { /* un fallo del snapshot no debe interrumpir el guardado de Productos */ }
}

function renderPersistenceStatus(){
  const el=$('#persistence-status'); if(!el)return;
  const localOk=(()=>{try{const k='fichas.__probe';localStorage.setItem(k,'1');localStorage.removeItem(k);return true;}catch(_){return false;}})();
  const isFile = location.protocol === 'file:';
  if (state.lote.length) {
    el.innerHTML = `Guardado local: <strong>${pl(state.lote.length, 'producto', 'productos')}</strong>. ${localOk ? 'Persistencia del navegador activa.' : 'El navegador restringe el almacenamiento.'}` +
      (isFile ? ' <strong>Importante:</strong> al abrir otro ZIP o mover el HTML, el navegador puede usar otro almacenamiento. Usa «Respaldo» para trasladarlos entre versiones.' : '');
  } else {
    el.innerHTML = 'No hay productos en este almacenamiento.' +
      (isFile ? ' Si tenías productos en otra versión del ZIP, debes abrir aquella versión y trasladar el respaldo, porque los archivos locales no comparten un origen de almacenamiento garantizado.' : '');
  }
}
function renderLote() {
  $('#lote-count').textContent = state.lote.length;
  renderPersistenceStatus();
  updateNavAvailability();
  const body = $('#lote-body');
  if (!state.lote.length) {
    renderExport();
    syncLoteButtons();
    body.innerHTML = `<div class="empty-state"><p><strong>Todavía no hay productos.</strong></p><p class="hint">Agrega productos desde el formulario o sube un CSV en la carga masiva.</p><div class="actions"><button type="button" class="btn btn--primary" data-nav-go="captura">Agregar producto</button></div></div>`;
    return;
  }
  syncLoteButtons();
  scheduleLoteKnowledge();
  let assessed;
  try { assessed = assessLote(); }
  catch (err) {
    if (window.console) console.error(err);
    body.innerHTML = `<div class="note note--warn"><p><strong>No se pudo calcular la evaluación de los productos.</strong> Tus ${pl(state.lote.length, 'producto', 'productos')} siguen guardados; descarga un respaldo si quieres conservarlos.</p></div><ul>${state.lote.map(it => `<li>${esc(it.sku || 'sin SKU')} · ${esc((CATS[it.cat] || {}).name || '')}</li>`).join('')}</ul>`;
    return;
  }
  const all = assessed.all;
  if (state.sel.size) { const live = new Set(all.map(x => x.it.id)); [...state.sel].forEach(id => { if (!live.has(id)) state.sel.delete(id); }); }
  const relMap = relations(all.map(x => ({ sku: x.it.sku, cat: x.it.cat, v: { ...x.e.res.vt.v, compat: x.it.v.compat } })));
  state.anomalies = assessed.anomalies;
  renderExport(assessed);
  const anomalySummary = Anomalies.summarize(state.anomalies);
  const healthSummary = Health.summarize(all.map(x => x.e));
  const seoSum = assessed.seoSum;
  const { contentSum, magSum, s360Sum } = assessed;
  const cnt = {}; [...Object.keys(FILTERS), ...Object.keys(UX.PRIMARY_FILTERS), ...Object.keys(UX.MORE_FILTERS)].forEach(k => { cnt[k] = all.filter(x => passFilter(x.e, k)).length; });
  const rows = visibleRows(all);
  const pages = Math.max(1, Math.ceil(rows.length / state.lotePageSize));
  if (state.lotePage >= pages) state.lotePage = pages - 1;
  const from = state.lotePage * state.lotePageSize, shown = rows.slice(from, from + state.lotePageSize);
  const auditRows = state.audit.slice(-8).reverse().map(x => `<li><strong>${esc(auditLabel(x.action))}</strong> · ${esc(x.sku || 'sin SKU')}${x.details && x.details.duplicadoDe ? ` (copia de ${esc(x.details.duplicadoDe)})` : ''} · ${esc(new Date(x.at).toLocaleString())}</li>`).join('');
  const filterLabel = k => (UX.PRIMARY_FILTERS[k] || UX.MORE_FILTERS[k] || FILTERS[k] || '');
  const primary = Object.entries(UX.PRIMARY_FILTERS).map(([k, l]) => {
    const n = cnt[k], off = k !== 'todos' && !n && state.loteFilter !== k;
    return `<button type="button" class="chip" data-filter="${k}" aria-pressed="${state.loteFilter === k}"${off ? ' disabled' : ''}>${esc(l)} (${n})</button>`;
  }).join('');
  const more = Object.entries(UX.MORE_FILTERS).map(([k, l]) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${state.loteFilter === k}"${!cnt[k] && state.loteFilter !== k ? ' disabled' : ''}>${esc(l)} (${cnt[k]})</button>`).join('');
  const legacy = more + Object.entries(FILTERS).filter(([k]) => k !== 'todos').map(([k, l]) =>
    `<button type="button" class="chip" data-filter="${k}" aria-pressed="${state.loteFilter === k}">${esc(l)} (${k === 'anomalías' ? anomalySummary.total : cnt[k]})</button>`).join('');
  const legacyActive = !UX.PRIMARY_FILTERS[state.loteFilter] && state.loteFilter !== 'todos';
  const anomTags = e => state.anomalies.filter(a => a.indexes.includes(e.__index)).map(a => `<span class="tag tag--${a.severity === 'error' ? 'bad' : 'warn'}">${esc(a.type === 'duplicate-sku' ? 'SKU duplicado' : a.type === 'duplicate-title' ? 'Título duplicado' : a.type === 'near-duplicate-sku' ? 'SKU similar' : a.type === 'near-duplicate-title' ? 'Título similar' : 'Dato pendiente')}</span>`).join(' ') || '<span class="hint">—</span>';
  const num = v => (v == null ? '—' : v);
  const metricsFull = e => `<div class="lmetrics"><span>Health <b>${num(e.health.score)}</b></span><span>SEO <b>${num(e.seo && e.seo.score && e.seo.score.total)}</b></span><span>Contenido <b>${num(e.content && e.content.score && e.content.score.total)}</b></span><span>Magento <b>${e.magento ? esc((MAG_SHORT[e.magento.state] || [])[1] || '—') : '—'}</b></span><span>360° <b>${num(e.s360 && e.s360.global && e.s360.global.score)}</b></span></div>`;
  /* Compacta: letras con el nombre completo al pasar el cursor, para que quepa en una línea. */
  const metricsCompact = e => { const ms = e.magento ? (MAG_SHORT[e.magento.state] || []) : []; return `<div class="lmetrics lmetrics--c"><span title="Health">H <b>${num(e.health.score)}</b></span><span title="SEO">S <b>${num(e.seo && e.seo.score && e.seo.score.total)}</b></span><span title="Contenido">C <b>${num(e.content && e.content.score && e.content.score.total)}</b></span><span title="Magento: ${esc(ms[1] || '—')}">M <b>${ms[0] ? `<span class="sdot sdot--${esc(ms[2])}" aria-hidden="true"></span><span class="sr-only">${esc(ms[1])}</span>` : '—'}</b></span><span title="Score 360°">360° <b>${num(e.s360 && e.s360.global && e.s360.global.score)}</b></span></div>`; };
  const metrics = e => state.dens === 'compact' ? metricsCompact(e) : metricsFull(e);
  const relLine = it => {
    const r = relMap.get(String(it.sku || '').toLowerCase());
    if (!r || !(r.upsell.length + r.related.length + r.crosssell.length)) return '';
    const l = (t, a) => a.length ? `<li><strong>${t}:</strong> ${a.map(esc).join(', ')}</li>` : '';
    return `<p class="hint"><strong>Productos relacionados que se exportan a Magento</strong> (solo si están en el mismo archivo):</p><ul class="seo-rules">${l('Alternativas (mismo principio activo, concentración y presentación)', r.upsell)}${l('Relacionados (misma marca o laboratorio)', r.related)}${l('Compatibles (los que capturaste)', r.crosssell)}</ul>`;
  };
  const famN = new Map(); state.lote.forEach(it => { if (it.familia) famN.set(it.familia, (famN.get(it.familia) || 0) + 1); });
  const famTag = it => it.familia && Fam ? ` <button type="button" class="tag tag--info tagbtn" data-fam="filter" data-fid="${esc(it.familia)}" title="Ver solo esta familia">Familia · ${famN.get(it.familia) || 1}</button>` : '';
  const famLine = it => {
    if (!it.familia || !Fam) return '';
    const mem = Fam.members(state.lote, it.familia), diff = Fam.differences(mem, CATS);
    const txt = x => diff.map(d => str1((x.v || {})[d.key])).filter(Boolean).join(' · ');
    return `<p class="hint"><strong>Familia de ${mem.length}:</strong> ${mem.map(x => `${x.id === it.id ? '<b>' : ''}${esc(x.sku || 'sin SKU')}${txt(x) ? ' (' + esc(txt(x)) + ')' : ''}${x.id === it.id ? '</b>' : ''}`).join(' · ')}. ${it.famVar ? `Su título y descripción usan la variación ${it.famVar} para no repetirse con los demás.` : 'Su título y descripción son los de referencia; los demás de la familia llevan una variación.'} <button type="button" class="linkbtn" data-fam="leave" data-id="${esc(it.id)}">Sacar de la familia</button> <button type="button" class="linkbtn" data-fam="dissolve" data-fid="${esc(it.familia)}">Deshacer la familia</button></p>`;
  };
  const detailBody = ({ it, e }) => {
    const recs = (e.s360 && e.s360.recommendations) || [];
    const nba = UX.nextBestAction(e, { CATS, cat: it.cat, values: it.v, humanReview: humanReviewOf(it) });
    const fixBtn = (rec, label) => { const t = UX.targetFor(rec, { CATS, cat: it.cat, values: it.v }); return t && ['field', 'sku', 'img', 'output', 'settings'].includes(t.kind) ? `<button type="button" class="btn btn--quiet" data-fix="${esc(it.id)}" data-fixrec="${recs.indexOf(rec)}">${esc(label)}</button>` : ''; };
    const topRecs = recs.slice(0, 4).map(r => `<li><span class="tag tag--${r.prioridad <= 3 ? 'bad' : r.prioridad <= 5 ? 'warn' : 'info'}">${esc(r.claseLabel)}</span> ${esc(r.texto)} ${fixBtn(r, 'Corregir')}</li>`).join('');
    return `<p class="hint"><strong>${esc(e.ux.label)}.</strong> ${esc(e.ux.why)}</p><p><strong>${esc(UX.attentionText(UX.summaryCounts(e)))}</strong></p>`
      + `<p class="hint">${esc(e.s360.global.explain)}</p>`
      + (nba.kind === 'accion' ? `<div class="nba nba--${esc(nba.clase)}"><h3>Qué hacer ahora · ${esc(nba.claseLabel)}</h3><p class="nba-main">${esc(nba.texto)}</p>${nba.impacto ? `<p class="nba-sub">${esc(nba.impacto)}</p>` : ''}</div>` : '')
      + (topRecs ? `<ul class="seo-rules">${topRecs}</ul>${recs.length > 4 ? `<p class="hint">y ${recs.length - 4} más. Edita el producto para verlas todas.</p>` : ''}` : '<p class="hint">Sin recomendaciones pendientes.</p>')
      + relLine(it) + famLine(it)
      + (e.ux.canRevoke ? `<button type="button" class="btn" data-revoke="${esc(it.id)}">Retirar aprobación</button>` : '');
  };
  const detail = x => `<tr class="lrow-detail"><td colspan="7">${detailBody(x)}</td></tr>`;
  state._detailBody = detailBody;
  const waitTag = it => { const ce = it.sku ? Catalog.find(state.catalog, it.sku) : null; return ce && ce.elegible && Catalog.status(state.catalog, ce) === 'esperando' ? ' <span class="tag tag--warn" data-wait-parent title="Es un complemento y aún no tiene producto principal en el catálogo.">Espera producto principal</span>' : ''; };
  const rowHTML = x => {
    const compact = state.dens === 'compact';
    const { it, e } = x, open = drawerMode() ? state.loteDrawer === it.id : state.loteOpen.has(it.id);
    return `<tr data-id="${esc(it.id)}"><td data-label="SKU">${Bulk ? `<input type="checkbox" class="bk-sel" data-bksel="${esc(it.id)}" aria-label="Marcar ${esc(it.sku || 'producto sin SKU')} para un cambio masivo"${state.sel.has(it.id) ? ' checked' : ''}> ` : ''}${esc(it.sku || 'sin SKU')}</td><td data-label="Categoría" class="cat">${compact ? `<span title="${esc(e.res.c.name)}" aria-label="${esc(e.res.c.name)}">${catIcon(it.cat, e.res.c.emoji)}</span>` : `${catIcon(it.cat, e.res.c.emoji)} ${esc(e.res.c.name)}`}</td><td class="t" data-label="Título">${esc(e.res.title.title)}${createdOf(it) ? `<div class="hint">Creado ${esc(dmy(createdOf(it)))}</div>` : ''}</td>`
      + `<td data-label="Estado"><span class="status status--${e.ux.tone}" title="${esc(e.ux.why)}"><span class="sdot" aria-hidden="true"></span> ${esc(e.ux.label)}</span> ${implTags(it)}${famTag(it)}${tagsHTML(e)}${waitTag(it)}</td>`
      + `<td data-label="Evaluación">${metrics(e)}</td><td data-label="Avisos">${anomTags(e)}</td>`
      + `<td class="ops">${e.ia ? `<button type="button" class="btn btn--ai" data-aiok="${it.id}">Confirmar IA</button>` : ''}`
      + `<button type="button" class="btn btn--quiet" data-toggle="${esc(it.id)}" aria-expanded="${open}">${open ? 'Ocultar' : 'Ver'}</button>`
      + `<button type="button" class="btn btn--quiet" data-edit="${it.id}">Editar</button>`
      + (compact ? '' : `<button type="button" class="btn btn--quiet" data-dup="${it.id}">Duplicar</button>`)
      + (compact ? `<details class="rowmenu"><summary class="btn btn--quiet" aria-label="Más acciones de ${esc(it.sku || 'producto')}">⋯</summary><div class="rowmenu-pop"><button type="button" class="btn btn--quiet" data-dup="${it.id}">Duplicar</button>` : '')
      + (e.ux.canApprove ? `<button type="button" class="btn btn--quiet" data-approve="${esc(it.id)}">Aprobar</button>` : '')
      + `<button type="button" class="btn btn--quiet" data-del="${it.id}">Eliminar</button>${compact ? '</div></details>' : ''}</td></tr>` + (open && !drawerMode() ? detail(x) : '');
  };
  const tableFor = list => `<div class="tablewrap"><table class="lote-table${state.dens === 'compact' ? ' lote-table--compact' : ''}">
      <thead><tr><th scope="col">SKU</th><th scope="col">Categoría</th><th scope="col">Título</th><th scope="col">Estado</th><th scope="col">Evaluación</th><th scope="col">Avisos</th><th scope="col">Acciones</th></tr></thead>
      <tbody>${list.map(rowHTML).join('')}</tbody></table></div>`;
  /* Agrupado por estado: cada grupo dice cuántos hay y por qué; se abren solos los que requieren acción. */
  const GROUPS = [['bloqueado', 'Bloqueados', 'bad', true], ['revisar', 'Por revisar', 'warn', true], ['listo', 'Listos para aprobar', 'ok', false], ['aprobado', 'Aprobados', 'info', false], ['', 'Sin estado', 'info', false]];
  const reasonsOf = list => { const m = new Map(); list.forEach(x => { const r = (((x.e.s360 && x.e.s360.recommendations) || []).find(y => y.severidad === 'error') || ((x.e.s360 && x.e.s360.recommendations) || [])[0]); if (r && r.texto) m.set(r.texto, (m.get(r.texto) || 0) + 1); }); return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t, n]) => `${n} · ${t.length > 60 ? t.slice(0, 59) + '…' : t}`).join(' · '); };
  const groupedHTML = list => {
    const by = new Map(GROUPS.map(g => [g[0], []]));
    list.forEach(x => { const b = UX.bucketOf(x.e); (by.get(b) || by.get('')).push(x); });
    return GROUPS.filter(g => by.get(g[0]).length).map(([key, label, tone, openDef]) => {
      const items = by.get(key), open = key in state.loteGroupOpen ? state.loteGroupOpen[key] : openDef, why = key === 'bloqueado' || key === 'revisar' ? reasonsOf(items) : '';
      return `<details class="lgroup" data-lgroup="${key}"${open ? ' open' : ''}><summary><span class="status status--${tone}">${esc(label)} ${items.length}</span>${why ? ` <span class="hint">${esc(why)}</span>` : ''}</summary>${tableFor(items.slice(0, 50))}${items.length > 50 ? `<p class="hint">Se muestran 50 de ${items.length}. Usa los filtros para ver el resto.</p>` : ''}</details>`;
    }).join('');
  };
  const kpi = (label, value) => `<div class="kpi"><span class="kpi-l">${esc(label)}</span><span class="kpi-v">${value == null ? '—' : value}</span></div>`;
  const summaryPanel =
    `<div class="summary-panel" aria-label="Resumen de calidad de los productos">` +
    `<div class="kpi-row">` +
      kpi('Health', healthSummary.average) +
      kpi('SEO', seoSum.average) +
      kpi('Contenido', contentSum.average) +
      kpi('Score 360°', s360Sum.average) +
    `</div>` +
    `<p class="mag-line"><strong>Magento:</strong> ${pl(magSum.ready, 'listo', 'listos')}, ${magSum.readyWithWarnings} con advertencias, ${pl(magSum.blocked, 'bloqueado', 'bloqueados')}${s360Sum.magento == null ? '' : ` · promedio de diagnóstico ${s360Sum.magento}`}</p>` +
    `<dl class="readout" aria-label="Detalle de la calidad de los productos">` +
      `<dt>Health</dt><dd>${healthSummary.total ? `rango ${healthSummary.min}–${healthSummary.max} · ${pl(healthSummary.bands.critica, 'crítico', 'críticos')} · ${healthSummary.bands.revisar} para revisar · ${healthSummary.bands.buena + healthSummary.bands.excelente} en buen estado` : 'sin productos evaluados'}</dd>` +
      `<dt>SEO</dt><dd class="seo-health">${seoSum.average == null ? '—' : `promedio ${seoSum.average}/100`}${seoSum.evaluados ? ` · mínimo ${seoSum.min}, máximo ${seoSum.max}` : ' · sin productos evaluados'} · ${pl(seoSum.byStatus.critico, 'crítico', 'críticos')} · ${seoSum.byStatus.revisar} por revisar · ${pl(seoSum.byStatus.pendiente, 'pendiente', 'pendientes')} · ${seoSum.byStatus.sin_evaluar} sin evaluar</dd>` +
      `<dt>Contenido</dt><dd>${contentSum.average == null ? '—' : `promedio ${contentSum.average}/100`} · ${contentSum.byStatus.critico} con contenido crítico</dd>` +
      `<dt>Score 360°</dt><dd>${s360Sum.average == null ? '—' : `promedio ${s360Sum.average}/100`} · ${s360Sum.bands.critica || 0} en estado crítico</dd>` +
    `</dl>` +
    `</div>`;
  body.innerHTML =
    `<details class="plain audit-box"><summary>Trazabilidad de los productos (${pl(state.audit.length, 'evento guardado', 'eventos guardados')})</summary><p class="hint">Cada evento guarda qué cambió, en qué SKU y cuándo; no guarda los valores de los campos.</p>${auditRows ? `<ul>${auditRows}</ul>` : '<p class="hint">Todavía no hay eventos.</p>'}</details>` +
    summaryPanel +
    bulkPanelHtml(all) +
    `<div class="lote-search"><label class="sr-only" for="lote-q">Buscar por SKU o nombre de producto</label><input type="search" id="lote-q" placeholder="Buscar por SKU o nombre de producto" value="${esc(state.loteQ)}" autocomplete="off"><label class="hint" for="lote-sort">Ordenar</label><select id="lote-sort">${Object.entries(LOTE_SORTS).map(([k, l]) => `<option value="${k}"${state.loteSort === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>` +
    `<div class="lote-search lote-search--impl"><label class="hint" for="lote-impl">Carga</label><select id="lote-impl">${Object.entries(LOTE_IMPL).map(([k, l]) => `<option value="${k}"${state.loteImpl === k ? ' selected' : ''}>${l}</option>`).join('')}</select>`
      + (Fam ? `<label class="hint" for="lote-fam">Familia</label><select id="lote-fam"><option value="todos"${!state.famView && state.loteFam === 'todos' ? ' selected' : ''}>Todos</option><option value="si"${!state.famView && state.loteFam === 'si' ? ' selected' : ''}>En familia</option><option value="no"${!state.famView && state.loteFam === 'no' ? ' selected' : ''}>Sin familia</option>${state.famView ? `<option value="vista" selected>${esc(state.famView.label)}</option>` : ''}</select>` : '')
      + `<label class="hint" for="lote-from">Creados desde</label><input type="date" id="lote-from" value="${esc(state.loteFrom)}"><label class="hint" for="lote-to">hasta</label><input type="date" id="lote-to" value="${esc(state.loteTo)}">`
      + `<button type="button" class="btn btn--quiet" data-dayset="today">Hoy</button>${state.loteFrom || state.loteTo ? '<button type="button" class="btn btn--quiet" data-dayset="clear">Quitar fechas</button>' : ''}</div>` +
    `<div class="filters" role="group" aria-label="Filtrar productos">${primary}</div>` +
    `<details class="filters-more"${legacyActive ? ' open' : ''}><summary>Más filtros</summary><div class="filters" role="group" aria-label="Más filtros de productos">${legacy}</div></details>` +
    `<p class="sr-only" id="lote-live" role="status" aria-live="polite">Mostrando ${rows.length} de ${pl(all.length, 'producto', 'productos')}${state.loteFilter !== 'todos' ? `. Filtro: ${esc(filterLabel(state.loteFilter))}` : ''}.</p>` +
    bulkBarHtml(rows) +
    (!rows.length ? `<p class="empty-state">${state.loteQ.trim() ? `Ningún producto coincide con «${esc(state.loteQ.trim())}». <button type="button" class="linkbtn" data-lqclear="1">Limpiar la búsqueda</button>` : 'Ningún producto coincide con este filtro. <button type="button" class="linkbtn" data-filter="todos">Ver todos</button>'}${state.loteImpl !== 'todos' || state.loteFrom || state.loteTo ? ' <button type="button" class="linkbtn" data-dayset="all">Quitar filtros de carga y fecha</button>' : ''}</p>`
      : state.loteGroup ? groupedHTML(rows) : tableFor(shown)) +
    (!state.loteGroup && (rows.length > state.lotePageSize || state.lotePage) ? `<div class="pager" role="navigation" aria-label="Páginas de productos"><span class="hint">Mostrando ${from + 1}–${from + shown.length} de ${rows.length}</span><span class="spacer"></span><label class="hint">Filas <select id="lote-size" aria-label="Filas por página">${[25, 50, 100].map(n => `<option value="${n}"${n === state.lotePageSize ? ' selected' : ''}>${n}</option>`).join('')}</select></label><button type="button" class="btn btn--quiet" data-page="-1"${state.lotePage ? '' : ' disabled'} aria-label="Página anterior">‹</button><span class="hint">${state.lotePage + 1} / ${pages}</span><button type="button" class="btn btn--quiet" data-page="1"${state.lotePage + 1 < pages ? '' : ' disabled'} aria-label="Página siguiente">›</button></div>` : '');
  renderLoteDrawer(all); scheduleBackup();
}
function syncLoteButtons() {
  const empty = !state.lote.length;
  ['lote-copy', 'lote-dl', 'lote-clear'].forEach(id => { const b = document.getElementById(id); if (b) { b.disabled = empty; b.title = empty ? 'Agrega productos para usar esta acción.' : ''; } });
}
function exportRows() {
  const keep = keepSet();
  const head = ['SKU', 'Categoría detectada', 'Título', 'Descripción Merchant Center', 'Descripción Magento (HTML)', 'Requiere receta médica', 'Estado', 'Datos faltantes', 'Meta title', 'Meta description', 'Alt imagen principal', 'Datos con IA'];
  const rows = state.lote.map(it => {
    const e = evalItem(it, keep), r = e.res;
    const blockedShort = r.mg.blocked ? r.mg.blocked.map(x => x.split('.')[0]) : [];
    const miss = [...new Set([...r.title.missing, ...blockedShort])].join('; ');
    return [it.sku || '', r.c.name, r.title.title, r.mc.text,
      r.mg.blocked ? 'BLOQUEADO: ' + blockedShort.join('; ') : r.mg.html.replace(/\n\s*/g, ''),
      r.mg.meta.receta || 'Sin declarar', e.tag[1] + (e.lang ? '; Revisar lenguaje' : ''), miss, r.meta.mt.text, r.meta.md.text, r.meta.alt.text, Object.entries(it.ai || {}).map(([k, v]) => `${v}: ${k}`).join('; ')];
  });
  return [head, ...rows];
}

/* ================= Fase 10: UX/UI avanzada =================
 * Todo se DERIVA de los resultados que ya calculan los motores (ux.js solo interpreta). Nada de esto
 * se guarda como fuente de verdad: el estado del producto, el siguiente paso y los indicadores de campo
 * se recalculan desde los datos actuales. Lo único que se persiste son eventos en la auditoría existente. */
const uxCtx = () => ({ CATS, cat: state.cat, values: state.v });
function formItem() {
  const c = CATS[state.cat], v = {};
  c.fields.forEach(fd => { const x = state.v[fd.key]; if (x != null && String(x).trim()) v[fd.key] = x; });
  return { id: state._editingId || undefined, cat: state.cat, v, sku: String(state.sku || '').trim(), img: String(state.img || '').trim(), ai: { ...state.aiFlags }, mtShort: !!state.mtShort };
}
const humanReviewKeys = () => Object.keys(state.aiFlags || {}).filter(k => (state.aiFlags[k] === 'sugerido' || state.aiFlags[k] === 'imagen') && String(state.v[k] || '').trim());
const isDirty = () => UX.itemSig(formItem()) !== state._baseSig;
/* Punto de partida del seguimiento de cambios: al cargar, limpiar, agregar o editar un producto. */
function resetTracking() { state.areaSuggest = null; state._prevV = { ...state.v }; state.changes = []; state._baseSig = UX.itemSig(formItem()); }
/* Antes/Después/Origen/Fecha de cada dato (solo de esta sesión; la auditoría guardada no almacena valores). */
function trackChanges() {
  const c = CATS[state.cat], prev = state._prevV || {};
  c.fields.forEach(fd => {
    const a = String(prev[fd.key] == null ? '' : prev[fd.key]), b = String(state.v[fd.key] == null ? '' : state.v[fd.key]);
    if (a === b) return;
    const o = UX.originOf(fd.key, { aiFlags: state.aiFlags, provenance: state._editingProvenance, changes: [], label: fd.label });
    state.changes = UX.recordChange(state.changes, { field: fd.key, label: fd.label, before: a, after: b, origin: o.text, at: new Date().toISOString() }, 50);
  });
  state._prevV = { ...state.v };
}
const regGoto = t => { state.gotos.push(t); return state.gotos.length - 1; };
const scoreTone = n => n == null ? 'info' : n >= 75 ? 'ok' : n >= 50 ? 'warn' : 'bad';
const MAG_SHORT = { READY: ['✓', 'Listo', 'ok'], READY_WITH_WARNINGS: ['⚠', 'Advertencias', 'warn'], BLOCKED: ['⛔', 'Bloqueado', 'bad'] };

function explainBlock(x) {
  return (x.que ? `<p><strong>Qué pasa:</strong> ${esc(x.que)}</p>` : '')
    + (x.porque ? `<p><strong>¿Por qué?</strong> ${esc(x.porque)}</p>` : '')
    + ((x.reglaIds && x.reglaIds.length) || x.regla ? `<p><strong>Regla:</strong> ${esc((x.reglaIds || []).join(', '))}${x.regla ? ` — ${esc(x.regla)}` : ''}</p>` : '')
    + (x.accion ? `<p><strong>Qué hacer:</strong> ${esc(x.accion)}</p>` : '');
}
const explainOfRec = r => explainBlock({ que: r.resultado, porque: r.porque, reglaIds: r.reglaIds, regla: r.regla, accion: r.texto });

/* ---- Guardado ---- */
function renderSaveState() {
  const el = $('#save-state'); if (!el) return;
  const sv = UX.effectiveSave(saveInfo.raw, isDirty());
  el.className = `save-state save-state--${sv.key}`;
  el.innerHTML = `<span aria-hidden="true">${sv.icon}</span> ${esc(sv.label)}`;
}

/* ---- Barra persistente del producto ---- */
function productName(c) {
  for (const k of ['principio', 'producto', 'modelo', 'componente', 'tipo']) if (c.fields.some(f => f.key === k) && String(state.v[k] || '').trim()) return String(state.v[k]).trim();
  return '';
}
function renderProductBar() {
  const bar = $('#prod-bar'); if (!bar) return;
  const c = CATS[state.cat], a = state.eval, has = hasAny(c), item = formItem();
  const dirty = isDirty(), saved = !!state._editingId && !dirty;
  const approved = saved && UX.isApproved(state.audit, item);
  const ctx = { hasData: has, saved, editing: !!state._editingId && dirty, approved, humanReview: humanReviewKeys() };
  const st = UX.deriveStatus(a || {}, ctx);
  state.uxStatus = st; state.uxCtx = ctx;
  if (state._lastStatusKey && state._lastStatusKey !== st.key) announce(`Estado del producto: ${st.label}`);
  state._lastStatusKey = st.key;
  const g = a && a.s360 && a.s360.global;
  const mg = a && a.magento ? MAG_SHORT[a.magento.state] : null;
  const val = x => (x == null ? '—' : String(x));
  const metric = (key, label, v, tone) => `<button type="button" class="pm pm--${tone}" data-evalgo="${key}" aria-label="${esc(label)}: ${esc(v)}. Ver por qué"><span class="pm-l">${esc(label)}</span><span class="pm-v">${esc(v)}</span></button>`;
  const metrics = [
    metric('health', 'Health', val(a && a.health && a.health.score), scoreTone(a && a.health && a.health.score)),
    metric('seo', 'SEO', val(a && a.seo && a.seo.score && a.seo.score.total), scoreTone(a && a.seo && a.seo.score && a.seo.score.total)),
    metric('content', 'Contenido', val(a && a.content && a.content.score && a.content.score.total), scoreTone(a && a.content && a.content.score && a.content.score.total)),
    metric('magento', 'Magento', mg ? `${mg[0]} ${mg[1]}` : '—', mg ? mg[2] : 'info'),
    metric('s360', 'Global 360°', val(g && g.score), g && g.band === 'bloqueado' ? 'bad' : scoreTone(g && g.score))
  ].join('');
  bar.innerHTML = `<div class="pbar-row"><div class="pbar-id"><span class="pbar-k">Producto</span>`
    + `<span class="pbar-f"><span class="lbl">SKU</span><b>${esc(item.sku || 'sin SKU')}</b></span>`
    + `<span class="pbar-f"><span class="lbl">Marca</span><b>${esc(String(state.v.marca || '').trim() || '—')}</b></span>`
    + `<span class="pbar-f pbar-opt"><span class="lbl">Producto</span><b>${esc(productName(c) || '—')}</b></span>`
    + `<span class="pbar-f pbar-opt"><span class="lbl">Categoría</span><b>${c.emoji} ${esc(c.name)}</b></span></div>`
    + `<div class="pbar-id"><span class="status status--${st.tone}" title="${esc(st.why)}"><span class="sdot" aria-hidden="true"></span> ${esc(st.label)}</span>${g && g.score != null ? `<span class="pbar-360" title="Score 360°">360° <b>${esc(g.score)}</b></span>` : ''}<span id="save-state" class="save-state" role="status"></span></div></div>`
    + `<p class="hint pbar-why">${esc(st.why)}</p>`;
  const mbox = $('#prod-metrics');
  if (mbox) mbox.innerHTML = `<div class="pbar-metrics" role="group" aria-label="Evaluación del producto">${metrics}</div>`;
  renderSaveState();
}

/* ---- «Qué hacer ahora» ---- */
function historyHTML() {
  const ch = (state.changes || []).slice().reverse();
  const evs = state.audit.filter(e => e && ((e.details && e.details.itemId && e.details.itemId === state._editingId) || (!(e.details && e.details.itemId) && state.sku && e.sku === state.sku))).slice(-6).reverse();
  if (!ch.length && !evs.length) return '';
  return `<details class="plain hist" data-histopen="1"${state.histOpen ? ' open' : ''}><summary>Ver historial</summary>`
    + (ch.length ? `<p class="hint">Cambios de esta sesión (no se guardan):</p><ul>${ch.slice(0, 12).map(x => `<li><strong>${esc(x.label)}</strong>: «${esc(x.before || 'vacío')}» → «${esc(x.after || 'vacío')}» · ${esc(x.origin)} · ${esc(new Date(x.at).toLocaleTimeString())}</li>`).join('')}</ul>` : '')
    + (evs.length ? `<p class="hint">Eventos guardados de este producto:</p><ul>${evs.map(e => `<li>${esc(String(e.action || '').replaceAll('_', ' '))} · ${esc(new Date(e.at).toLocaleString())}</li>`).join('')}</ul>` : '')
    + '</details>';
}
function renderGuide() {
  const box = $('#prod-guide'); if (!box) return;
  const a = state.eval, c = CATS[state.cat], has = hasAny(c), ctx = state.uxCtx || {};
  const steps = UX.stepOf(state.uxStatus || { key: 'BORRADOR' }, a || {}, ctx);
  const stepsHTML = `<ol class="steps" aria-label="Flujo de trabajo">${steps.map(x => `<li data-state="${x.state}"${x.state === 'current' ? ' aria-current="step"' : ''}>${esc(x.label)}</li>`).join('')}</ol>`;
  if (!has) {
    box.innerHTML = stepsHTML + `<div class="nba nba--listo"><h3>Siguiente paso</h3><p class="nba-main">Empieza por capturar la marca y los datos del producto.</p><p class="nba-sub">Mientras escribes verás aquí qué está completo, qué está mal y qué hacer.</p></div>`;
    return;
  }
  const counts = UX.summaryCounts(a || {});
  const nba = UX.nextBestAction(a || {}, { ...uxCtx(), humanReview: ctx.humanReview });
  const btn = nba.button && nba.target ? `<button type="button" class="btn btn--primary" data-goto="${regGoto(nba.target)}">${esc(nba.button)}</button>` : '';
  const nbaHTML = nba.kind === 'listo'
    ? `<div class="nba nba--listo"><h3>Siguiente paso</h3><p class="nba-main">${esc(state.uxStatus && state.uxStatus.canApprove ? 'Todo en orden. Puedes aprobar el producto.' : nba.texto)}</p></div>`
    : `<div class="nba nba--${esc(nba.clase)}"><h3>Qué hacer ahora · ${esc(nba.claseLabel)}</h3><p class="nba-main">${esc(nba.texto)}</p>${nba.resultado && nba.resultado !== nba.texto ? `<p class="nba-sub">${esc(nba.resultado)}</p>` : ''}${nba.impacto ? `<p class="nba-sub"><strong>Qué cambia:</strong> ${esc(nba.impacto)}</p>` : ''}<div class="nba-row">${btn}${nba.more > 0 ? `<span class="hint">y ${nba.more} más</span>` : ''}</div></div>`;
  const alerts = UX.contextAlerts(a || {}, uxCtx()).map(x => `<div class="ctx-item ctx-item--${x.tone}"><span>${esc(x.text)}</span><button type="button" class="btn" data-goto="${regGoto(x.action)}">${esc(x.button)}</button></div>`).join('');
  const st = state.uxStatus || {};
  const approve = st.canApprove && state._editingId ? `<button type="button" class="btn btn--primary" data-approve="${esc(state._editingId)}">Aprobar producto</button>`
    : st.canRevoke && state._editingId ? `<button type="button" class="btn" data-revoke="${esc(state._editingId)}">Retirar aprobación</button>`
    : !state._editingId ? '<span class="hint">Para aprobar, primero agrégalo a Productos.</span>' : '';
  box.innerHTML = stepsHTML + `<p class="guide-counts">${esc(UX.attentionText(counts))}</p>` + nbaHTML + (alerts ? `<div class="ctx">${alerts}</div>` : '') + (approve ? `<div class="nba-row">${approve}</div>` : '') + historyHTML();
}

/* ---- Indicadores por campo ---- */
function renderFieldMeta() {
  state.ksugs = [];
  const c = CATS[state.cat], has = hasAny(c), a = state.eval, res = state.out;
  const states = has && a ? UX.fieldStates(a, uxCtx()) : {};
  const usageCtx = { CATS, cat: state.cat, titleKeys: res ? UX.titleKeysOf(res) : [], metaKeys: UX.metaKeysOf(state.meta, state.cat) };
  c.fields.filter(fd => fd.type !== 'select').forEach(fd => {
    const box = document.getElementById('fm-' + fd.key); if (!box) return;
    const st = has ? states[fd.key] : null, val = String(state.v[fd.key] || '').trim();
    let html = '', meta = '';
    if (st) {
      html += `<span class="fchip fchip--${st.key}"><span class="sdot sdot--${st.key}" aria-hidden="true"></span> ${esc(st.label)}</span>`;
      if (st.issues.length) html += `<details class="fwhy" data-fopen="${fd.key}"${state.fOpen[fd.key] ? ' open' : ''}><summary>¿Por qué?</summary>${st.issues.slice(0, 3).map(explainBlock).join('')}</details>`;
    }
    if (val) {
      const u = UX.usageOf(fd.key, usageCtx);
      const o = UX.originOf(fd.key, { aiFlags: state.aiFlags, provenance: state._editingProvenance, changes: res ? res.vt.changes : [], label: fd.label });
      const lines = [];
      if (o.normalized) lines.push(`Interpretación: ${esc(o.normalized.from)} → ${esc(o.normalized.to)}`);
      lines.push((u.used.length ? `Usado en: ${u.items.filter(x => x.on).map(x => '✓ ' + esc(x.label)).join(' ')}` : 'Aún no alimenta ningún texto') + ` · Origen: ${esc(o.text)}`);
      meta += lines.map(l => `<span class="fline">${l}</span>`).join('');
    }
    if (has) { const k = knowledgeHtml(fd.key, val); meta += k.info; html += k.action; }
    if (meta) html += `<details class="fwhy fdetail" data-fopen="${fd.key}__meta"${state.fOpen[fd.key + '__meta'] ? ' open' : ''}><summary>Detalles</summary>${meta}</details>`;
    box.innerHTML = html;
    const input = document.getElementById('f-' + fd.key);
    if (input) input.setAttribute('aria-invalid', st && st.key === 'bad' ? 'true' : 'false');
  });
  /* SKU e imagen principal */
  const recs = has && a ? a.s360.recommendations : [];
  const forKind = k => recs.filter(r => { const t = UX.targetFor(r, uxCtx()); return t && t.kind === k; });
  const chip = (key, icon, label) => `<span class="fchip fchip--${key}"><span class="sdot sdot--${key}" aria-hidden="true"></span> ${esc(label)}</span>`;
  const sk = $('#fm-sku'), im = $('#fm-img');
  if (sk) {
    const iss = forKind('sku');
    let html = '';
    if (has) {
      if (iss.some(r => r.severidad === 'error' || r.clase === 'bloqueo')) html = chip('bad', '❌', 'Error');
      else if (state.sku.trim()) html = chip('ok', '✓', 'Correcto');
      else html = chip('pending', '○', 'Pendiente');
      if (iss.length) html += `<details class="fwhy" data-fopen="sku"${state.fOpen.sku ? ' open' : ''}><summary>¿Por qué?</summary>${iss.slice(0, 3).map(explainOfRec).join('')}</details>`;
      if (state.sku.trim() && !iss.length) html += `<span class="fline">Usado en: ✓ Magento (columna sku)</span>`;
    }
    sk.innerHTML = html;
    const inp = $('#sku'); if (inp) inp.setAttribute('aria-invalid', iss.some(r => r.clase === 'bloqueo') && has ? 'true' : 'false');
  }
  if (im) {
    const iss = forKind('img');
    let html = '';
    if (has) {
      if (state.img.trim()) html = chip('ok', '✓', 'Correcto') + `<span class="fline">Usado en: ✓ Magento (base_image)</span>`;
      else if (iss.length) html = chip('info', 'ℹ', 'Información') + `<details class="fwhy" data-fopen="img"${state.fOpen.img ? ' open' : ''}><summary>¿Por qué?</summary>${iss.slice(0, 2).map(explainOfRec).join('')}</details>`;
    }
    im.innerHTML = html;
  }
}

/* ---- Vista previa progresiva: «Este dato alimenta estos campos» ---- */
function renderLivePreview() {
  const box = $('#live'); if (!box) return;
  const r = state.out, c = CATS[state.cat];
  if (!r || !hasAny(c)) { box.innerHTML = '<p class="hint">Aquí aparecerán el título, las metas, la descripción y el HTML de Magento a medida que captures.</p>'; return; }
  const clip = (t, n = 110) => { t = String(t || '').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const item = (label, ok, text, pending) => `<li><span aria-hidden="true">${ok ? '✓' : '○'}</span> <strong>${esc(label)}:</strong> ${ok ? esc(clip(text)) : `<span class="hint">${esc(pending)}</span>`}</li>`;
  const m = r.meta;
  const rows = [
    item('Título generado', !!r.title.title, r.title.title, r.title.missing.length ? `falta ${r.title.missing.join(', ')}` : 'se genera con la marca y los datos'),
    item('Meta title', !!(m.confirmed && m.mt.text), m.mt.text, m.confirmed ? 'se genera con los datos' : 'estructura sin confirmar en Ajustes'),
    item('Meta description', !!(m.confirmed && m.md.text), m.md.text, m.confirmed ? 'se genera con los datos' : 'estructura sin confirmar en Ajustes'),
    item('Descripción (Merchant Center)', !!r.mc.text, r.mc.text, 'aún sin datos'),
    item('Ficha técnica y Magento', !r.mg.blocked && !!r.mg.html, `HTML de ${r.mg.html.length} caracteres`, r.mg.blocked ? 'bloqueado: ' + r.mg.blocked.map(x => String(x).split('.')[0]).join('; ') : 'aún sin datos')
  ];
  box.innerHTML = `<details class="plain live" data-fopen="__live"${state.fOpen.__live === false ? '' : ' open'}><summary>Se genera con lo que capturas</summary><ul class="live-list">${rows.join('')}</ul></details>`;
}
function renderUxChrome() {
  [renderProductBar, renderGuide, renderFieldMeta, renderLivePreview].forEach(fn => { try { fn(); } catch (err) { if (window.console) console.error(err); } });
}

/* ---- Navegación ---- */
const reducedMotion = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (_) { return false; } };
function scrollToEl(el) {
  if (!el || !el.scrollIntoView) return;
  try { el.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }); } catch (_) { el.scrollIntoView(); }
}
function highlight(el, cls, ms) { if (!el) return; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms || 2400); }
function setNav(name) { $$('#mainnav [data-nav]').forEach(b => b.setAttribute('aria-current', String(b.dataset.nav === name))); }
/* Validación y Contenido solo tienen sentido con un producto capturado; Exportación, con algo en Productos.
 * Se deshabilitan en el riel (no se ocultan) en vez de llevar a un estado vacío sin aviso previo. */
function updateNavAvailability() {
  const hasProduct = hasAny(CATS[state.cat]);
  const hasLote = state.lote.length > 0;
  const gate = (name, on, why) => { const b = document.querySelector(`#mainnav [data-nav="${name}"]`); if (!b) return; b.disabled = !on; b.title = on ? '' : why; };
  gate('validacion', hasProduct, 'Captura un producto primero');
  gate('contenido', hasProduct, 'Captura un producto primero');
  gate('exportacion', hasLote, 'Agrega productos primero');
}
function navTo(name) {
  setNav(name);
  if (name === 'config') { openSettings(); return; }
  if (name === 'respaldo') { openSettings('respaldo'); return; }
  if (name === 'validacion') setTab('eval');
  if (name === 'contenido' && state.tab === 'eval') setTab('titulo');
  const sel = { captura: '#h-prod', validacion: '#h-out', contenido: '#h-out', lote: '#lote', exportacion: '#exportar', conocimiento: '#conocimiento', catalogo: '#catalogo', respaldo: '#respaldo', categorias: '#categorias' }[name];
  if (name === 'conocimiento') renderKnowledge();
  scrollToEl(document.querySelector(sel));
}
function openEvalSection(key) {
  state.evalOpen[key] = true;
  const d = document.querySelector(`#panel-eval [data-evalopen="${key}"]`);
  if (d) d.open = true;
  return d;
}
/* Lleva al usuario al campo (o al detalle) de un hallazgo: cambia de sección, enfoca, resalta y abre la explicación. */
function goTo(t) {
  if (!t) return;
  try {
    if (t.kind === 'field' || t.kind === 'sku' || t.kind === 'img') {
      setNav('captura');
      const el = document.getElementById(t.kind === 'field' ? 'f-' + t.key : t.kind);
      if (!el) { notify('No encontré ese campo en el formulario.', 'warn'); return; }
      for (let p = el.closest('details'); p; p = p.parentElement && p.parentElement.closest('details')) p.open = true;
      scrollToEl(el);
      try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); }
      highlight(el.closest('.field') || el, 'field--hl');
      const key = t.kind === 'field' ? t.key : t.kind;
      state.fOpen[key] = true;
      const d = document.querySelector(`#fm-${key} details`); if (d) d.open = true;
      announce(`Campo ${t.label || ''}. Revisa la explicación debajo del campo.`);
    } else if (t.kind === 'output') {
      setNav('contenido'); setTab(t.tab);
      const el = document.querySelector(t.anchor) || document.getElementById('panel-' + t.tab);
      if (el) { if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); scrollToEl(el); try { el.focus({ preventScroll: true }); } catch (_) {} highlight(el, 'hl-block'); }
      announce(`Mostrando ${t.label || 'el resultado'}.`);
    } else if (t.kind === 'settings') {
      openSettings(t.settings);
    } else if (t.kind === 'axis') {
      setNav('validacion'); setTab('eval');
      const key = t.axis === 'axis' ? 's360' : t.axis;
      const d = openEvalSection(key);
      if (d) { scrollToEl(d); const sm = d.querySelector('summary'); if (sm) { try { sm.focus({ preventScroll: true }); } catch (_) {} } highlight(d, 'hl-block'); }
    }
  } catch (err) { if (window.console) console.error(err); notify('No se pudo abrir esa sección. Intenta nuevamente.', 'error'); }
}

/* ---- Aprobación derivada (se registra en la auditoría existente; si los datos cambian deja de valer) ---- */
function setApproval(id, on) {
  const it = state.lote.find(x => x.id === id);
  if (!it) { notify('No encontré ese producto en Productos.', 'warn'); return; }
  if (on) {
    const e = (state._lastAssess ? state._lastAssess.all.find(x => x.it.id === id) : null) || null;
    if (e && !e.e.ux.canApprove) { notify('Este producto todavía no está listo para aprobarse.', 'warn'); return; }
  }
  state.audit.push(Anomalies.event(on ? 'producto_aprobado' : 'aprobacion_retirada', it, { itemId: it.id, sig: UX.itemSig(it) }));
  state.audit = trimAudit(state.audit);
  persist('fichas.audit.v1', state.audit);
  renderLote(); renderOutputs();
  notify(on ? 'Producto aprobado.' : 'Aprobación retirada.', on ? 'ok' : 'warn');
}

/* ---- Eliminar con confirmación ---- */
async function confirmDelete(id) {
  const it = state.lote.find(x => x.id === id); if (!it) return;
  const ok = await confirmDialog({ title: '¿Eliminar este producto?', message: `Se quitará ${it.sku ? 'el SKU ' + it.sku : 'el producto'} de Productos. Esta acción no se puede deshacer; si quieres conservar una copia, usa «Respaldo».`, confirmLabel: 'Eliminar', danger: true });
  if (!ok) return;
  state.lote = state.lote.filter(x => x.id !== id);
  if (state._editingId === id) { state._editingId = null; state._editingProvenance = null; syncAddButton(); resetTracking(); }
  state.loteOpen.delete(id);
  state.audit.push(Anomalies.event('producto_eliminado', it, { itemId: id })); state.audit = trimAudit(state.audit);
  persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  renderLote(); renderOutputs();
  notify('Producto eliminado.');
}

/* Eventos */
$('#cats').addEventListener('change', e => {
  if (e.target.name !== 'cat') return;
  state.cat = e.target.value;
  catOpen = false;
  renderForm(); renderOutputs();
});
$('#catstep-summary').addEventListener('click', () => { catOpen = true; renderCatStep(); });
$('#catstep-close').addEventListener('click', () => { catOpen = false; renderCatStep(); });
function clearAiFlag(e, k) {
  if (!state.aiFlags[k]) return;
  delete state.aiFlags[k];
  const f = e.target.closest && e.target.closest('.field'), b = f && f.querySelector('.ai-badge');
  if (b) b.remove();
}
$('#form').addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.key;
  if (!k) return;
  state.v[k] = e.target.value;
  clearAiFlag(e, k);
  renderOutputs();
});
$('#form').addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.key;
  if (!k) return;
  if (k === 'principio') applyClasif();
  /* «change» llega al salir de un campo, justo antes del clic en un botón: si el valor ya estaba registrado por «input» no se vuelve a pintar,
   * porque reemplazar los botones entre el mousedown y el mouseup hacía que el primer clic se perdiera. */
  if (state.v[k] === e.target.value) return;
  state.v[k] = e.target.value;
  renderOutputs();
});
$('#sku').addEventListener('input', e => { state.sku = e.target.value; renderOutputs(); });
$('#img').addEventListener('input', e => { state.img = e.target.value; renderOutputs(); });
$('#keep').value = state.keepText;
$('#keep').addEventListener('input', e => { state.keepText = e.target.value; store.set('fichas.keep.v1', state.keepText); renderOutputs(); renderLote(); });

$$('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
document.addEventListener('toggle', e => { if (e.target.id === 'chg') state.chgOpen = e.target.open; }, true);
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.copy && state.out) {
    const r = state.out;
    if (t.dataset.copy === 'title') copyText(r.title.title, 'Título copiado');
    if (t.dataset.copy === 'mc') copyText(r.mc.text, 'Descripción copiada');
    if (t.dataset.copy === 'mg' && r.mg.html) copyText(r.mg.html, 'HTML copiado');
    if (t.dataset.copy === 'mgfull' && r.mg.html) copyText(mgFull(r.mg), 'HTML con metadatos copiado');
    if (['mt', 'md', 'alt'].includes(t.dataset.copy)) copyText(r.meta[t.dataset.copy].text, 'Copiado');
  }
  if (t.dataset.photodel !== undefined) { state.photos.splice(+t.dataset.photodel, 1); renderPhotos(); }
  if (t.dataset.imgapply) applyImgReview();
  if (t.dataset.imgcancel) { state.imgResult = null; renderImgReview(); }
  if (t.dataset.why) askWhy(t.dataset.why);
  if (t.dataset.setopen) openSettings(t.dataset.setopen);
  if (t.dataset.settab) showSettingsTab(t.dataset.settab);
  if (t.dataset.mgview) { state.mgView = t.dataset.mgview; renderOutputs(); }
  if (t.dataset.meta) {
    if (t.dataset.meta === 'all') { const src = state.meta.cats[state.metaEditCat]; Object.keys(CATS).forEach(id => { state.meta.cats[id].mt = clone(src.mt); state.meta.cats[id].md = clone(src.md); }); toast('Título y descripción meta copiados a todas las categorías'); }
    if (t.dataset.meta === 'reset') { state.meta.cats[state.metaEditCat] = defMetaCat(state.metaEditCat); toast('Categoría restablecida'); }
    saveMeta(); renderMetaCfg(); renderOutputs(); renderExport();
  }
  if (t.dataset.filter) {
    state.loteFilter = t.dataset.filter; state.loteShown = 50; state.lotePage = 0; renderLote();
    const chip = document.querySelector(`#lote-body [data-filter="${state.loteFilter}"]`); if (chip && !chip.disabled) chip.focus();
    const lv = $('#lote-live'); if (lv) announce(lv.textContent);
  }
  if (t.dataset.page) { state.lotePage = Math.max(0, state.lotePage + Number(t.dataset.page)); renderLote(); }
  if (t.dataset.aiapply !== undefined) {
    const s = (state.aiSuggest || [])[+t.dataset.aiapply];
    if (!s) return;
    if ((state.v[s.campo] || '').trim()) { toast('Ese campo ya tiene un dato.'); return; }
    state.v[s.campo] = s.valor; state.aiFlags[s.campo] = 'sugerido';
    state.aiSuggest.splice(+t.dataset.aiapply, 1);
    renderForm(); renderOutputs(); renderAiSuggest();
  }
  if (t.dataset.aiok) {
    const it = state.lote.find(x => x.id === t.dataset.aiok);
    if (it) { it.ai = Object.fromEntries(Object.entries(it.ai || {}).map(([k, v]) => [k, (v === 'sugerido' || v === 'imagen') ? 'confirmado' : v])); it.provenance = Anomalies.provenanceFor(it, it.provenance); state.audit.push(Anomalies.event('ia_confirmada', it, { fields: Object.keys(it.ai || {}) })); state.audit = trimAudit(state.audit); persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit); renderLote(); toast('Datos de IA confirmados'); }
  }
  if (t.dataset.bulk === 'ai') bulkAi();
  if (t.dataset.bulk === 'cancel' && state.bulk && state.bulk.ctl) state.bulk.ctl.abort();
  if (t.dataset.bulk === 'add') bulkConfirmAdd();
  if (t.dataset.bulk === 'discard') { state.bulk = null; state.bulkText = ''; $('#bulk-status').textContent = ''; renderBulk(); }
  if (t.dataset.del) confirmDelete(t.dataset.del);
  if (t.dataset.edit) startEdit(t.dataset.edit);
  if (t.dataset.dup) startDuplicate(t.dataset.dup);
});
function startEdit(id, then) {
  const it = state.lote.find(x => x.id === id);
  if (!it) { notify('No encontré ese producto en Productos.', 'warn'); return false; }
  state.cat = it.cat; state.v = { ...it.v }; state.sku = it.sku || ''; state._editingProvenance = it.provenance || {}; state._dupFrom = null; state._editingId = it.id; state.img = it.img || ''; state.aiFlags = { ...(it.ai || {}) }; state.mtShort = !!it.mtShort; state.aiSuggest = [];
  catOpen = false;
  resetTracking();
  // El producto permanece en Productos hasta que se guarden los cambios: si se cierra la página o se limpia el formulario no se pierde.
  renderCats(); renderForm(); renderOutputs(); renderLote(); syncAddButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  notify('Editando producto. Pulsa «Guardar cambios» al terminar; si limpias el formulario se conserva la versión anterior.', 'info');
  if (typeof then === 'function') then();
  return true;
}

/* Duplicar: abre el formulario con los datos del producto como uno NUEVO. No se guarda nada hasta «Agregar»; el SKU queda vacío (es la llave de Magento). */
function startDuplicate(id) {
  const it = state.lote.find(x => x.id === id);
  if (!it) { notify('No encontré ese producto en Productos.', 'warn'); return false; }
  state.cat = it.cat; state.v = { ...it.v }; state.sku = ''; state._editingProvenance = null; state._editingId = null; state.img = it.img || ''; state.aiFlags = { ...(it.ai || {}) }; state.mtShort = !!it.mtShort; state.aiSuggest = [];
  state._dupFrom = { id: it.id, sku: it.sku || '' };
  catOpen = false;
  resetTracking();
  renderCats(); renderForm(); renderOutputs(); renderLote(); syncAddButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const f = $('#sku'); if (f) { f.value = ''; f.focus(); }
  notify(`Copia de ${it.sku ? 'SKU ' + it.sku : 'un producto sin SKU'}. Cambia lo que sea distinto, escribe el SKU nuevo y pulsa «Agregar a Productos». Hasta entonces no se guarda nada.`, 'info');
  return true;
}

$('#add').addEventListener('click', () => {
  applyClasif();
  if (state._dupFrom) {
    const nsku = state.sku.trim();
    if (!nsku) { notify('Escribe el SKU de la copia antes de agregarla.', 'warn'); const f = $('#sku'); if (f) f.focus(); return; }
    if (state.lote.some(x => x.sku && x.sku.trim() === nsku)) { notify(`El SKU ${nsku} ya existe en Productos. La copia necesita uno nuevo.`, 'warn'); const f = $('#sku'); if (f) f.focus(); return; }
  }
  const c = CATS[state.cat];
  if (!hasAny(c)) { notify('Captura al menos la marca para agregar el producto.', 'warn'); const f = $('#f-marca'); if (f) f.focus(); return; }
  const v = {};
  c.fields.forEach(fd => { if (state.v[fd.key]) v[fd.key] = state.v[fd.key]; });
  const newItem = { id: state._editingId || uid(), sku: state.sku.trim(), img: state.img.trim(), cat: state.cat, v, ai: { ...state.aiFlags }, mtShort: !!state.mtShort };
  const prevItem = state._editingId ? state.lote.find(x => x.id === state._editingId) : null;
  if (prevItem) { if (prevItem.createdAt) newItem.createdAt = prevItem.createdAt; if (prevItem.impl) newItem.impl = prevItem.impl; if (prevItem.familia) newItem.familia = prevItem.familia; if (prevItem.famVar) newItem.famVar = prevItem.famVar; } else newItem.createdAt = new Date().toISOString();
  /* Autocorrección segura (nivel 3): solo reglas deterministas o equivalencias confirmadas, nunca datos críticos. El original queda guardado y se puede revertir. */
  const autoFix = Knowledge && Knowledge.settings().autoCorrect ? Knowledge.safeCorrections(newItem) : [];
  if (autoFix.length) newItem.v = Knowledge.applyCorrections(newItem.v, autoFix);
  newItem.provenance = Anomalies.provenanceFor(newItem, state._editingProvenance || null);
  const editIdx = state._editingId ? state.lote.findIndex(x => x.id === state._editingId) : -1;
  const action = state._editingId ? 'producto_actualizado' : 'producto_agregado';
  if (editIdx >= 0) state.lote[editIdx] = newItem; else state.lote.push(newItem);
  const dupFrom = !state._editingId && state._dupFrom ? state._dupFrom : null;
  state.audit.push(Anomalies.event(action, newItem, { fields: Object.keys(v), itemId: newItem.id, ...(dupFrom ? { duplicadoDe: dupFrom.sku || dupFrom.id } : {}) }));
  state.audit = trimAudit(state.audit);
  const saved = persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  try { saveQualitySnapshot(state._editingId ? 'producto_actualizado' : 'producto_agregado'); } catch (err) { if (window.console) console.error(err); }
  const wasEditing = !!state._editingId;
  state.v = {}; state.sku = ''; state.img = ''; state.mtShort = false; state.aiFlags = {}; state.aiSuggest = []; state._editingId = null; state._editingProvenance = null; state._dupFrom = null;
  resetTracking();
  renderForm(); renderOutputs(); renderLote(); renderAiSuggest(); resetPhotos(); syncAddButton();
  learnFromSave(newItem, prevItem, autoFix);
  const fixMsg = autoFix.length ? ` Corrección segura: ${autoFix.map(c => `«${c.original}» → «${c.corrected}»`).join(', ')} (reversible en Conocimiento).` : '';
  if (saved) notify((wasEditing ? 'Cambios guardados.' : 'Producto guardado.') + fixMsg, 'ok');
  else notify('El producto está en Productos, pero el navegador no pudo guardarlo. Descarga un respaldo para no perderlo.', 'error');
  queueLinking(catalogSync([newItem]));
});
function syncAddButton() { const b = $('#add'); if (b) b.textContent = state._editingId ? 'Guardar cambios' : 'Agregar a Productos'; }
$('#clear').addEventListener('click', async () => {
  if (isDirty() && hasAny(CATS[state.cat])) {
    const ok = await confirmDialog({ title: '¿Limpiar el formulario?', message: state._editingId ? 'Perderás los cambios sin guardar. El producto conserva su versión anterior en Productos.' : 'Perderás lo capturado, que todavía no está en Productos.', confirmLabel: 'Limpiar', danger: true });
    if (!ok) return;
  }
  state.v = {}; state.sku = ''; state.img = ''; state.mtShort = false; state.aiFlags = {}; state.aiSuggest = []; state._editingId = null; state._editingProvenance = null; state._dupFrom = null;
  resetTracking();
  renderForm(); renderOutputs(); renderAiSuggest(); resetPhotos(); syncAddButton();
  notify('Formulario limpio.', 'ok');
});
$('#lote-clear').addEventListener('click', async () => {
  if (!state.lote.length) { notify('Ya no hay productos.', 'warn'); return; }
  const n = state.lote.length;
  const ok = await confirmDialog({ title: '¿Vaciar todos los productos?', message: `Se eliminarán ${pl(n, 'producto', 'productos')}. Esta acción no se puede deshacer. Si quieres conservarlos, descarga antes un respaldo.`, confirmLabel: 'Vaciar productos', danger: true });
  if (!ok) return;
  state.lote = []; state.loteOpen.clear();
  state.audit.push(Anomalies.event('lote_vaciado', null, { count: n })); state.audit = trimAudit(state.audit);
  persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  if (state._editingId) { state._editingId = null; state._editingProvenance = null; syncAddButton(); resetTracking(); }
  renderLote(); renderOutputs();
  notify('Productos vaciados.', 'ok');
});
$('#lote-copy').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!state.lote.length) { notify('No hay productos.', 'warn'); return; }
  await copyText(toSheet(exportRows(), '\t'), 'Productos copiados. Pégalos en tu hoja de cálculo.');
}, 'copiar los productos'));

/* Descarga de archivos (sin dependencias: Blob y un enlace temporal) */
async function saveFile(filename, data, mime) {
  const type=mime || 'application/octet-stream';
  const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(String(data));
  const blob = new Blob([bytes], { type });
  // Android/iOS: ofrecer compartir/guardar el archivo cuando el navegador no respeta
  // el atributo download de enlaces blob (común en navegadores embebidos).
  try {
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    if (mobile && navigator.share && typeof File === 'function') {
      const file = new File([blob], filename, { type });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: filename });
        notify(`Archivo generado: ${filename}`, 'ok'); return true;
      }
    }
  } catch (e) {
    if (e && e.name === 'AbortError') { notify('Descarga cancelada.', 'warn'); return false; }
  }
  try {
    if (window.URL && URL.createObjectURL) {
      const url = URL.createObjectURL(blob), a=document.createElement('a');
      a.href=url; a.download=filename; a.rel='noopener'; a.target='_blank'; a.style.display='none';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),10000);
      notify(`Archivo generado: ${filename}`, 'ok'); return true;
    }
  } catch(_) {}
  try {
    let binary=''; const chunk=0x8000;
    for(let i=0;i<bytes.length;i+=chunk) binary+=String.fromCharCode(...bytes.subarray(i,i+chunk));
    const url='data:'+type+';base64,'+btoa(binary), a=document.createElement('a');
    a.href=url; a.download=filename; a.target='_blank'; a.rel='noopener'; a.style.display='none';
    document.body.appendChild(a); a.click(); a.remove(); notify(`Archivo generado: ${filename}`, 'ok'); return true;
  } catch(_) {
    notify('No se pudo descargar. Intenta nuevamente.', 'error');
    if (typeof data === 'string') manualCopyDialog(data, `No se pudo descargar ${filename}`);
    return false;
  }
}
$('#lote-dl').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!state.lote.length) { notify('No hay productos.', 'warn'); return; }
  await saveFile('fichas-catalogo.csv', '\uFEFF' + toSheet(exportRows(), ','));
}, 'descargar el CSV'));

/* Datos crudos: extracción por reglas y diccionarios */
const catOptions = Object.entries(CATS).map(([id, c]) => `<option value="${id}">${c.emoji} ${esc(c.name)}</option>`).join('');
$('#raw-cat').innerHTML = `<option value="">Detectar automáticamente</option>` + catOptions;
const saveDic = () => store.set('fichas.dic.v1', state.dic);
function extractOpts(cat) {
  return {
    cat: cat || null, suggestBrand: !!state.dic.pos,
    dic: { marcas: parseDic(state.dic.marcas), principios: parseDic(state.dic.principios), labs: parseDic(state.dic.labs) }
  };
}
$('#extract').addEventListener('click', () => {
  const raw = $('#raw').value.trim(), st = $('#extract-status');
  if (!raw) { st.className = 'status bad'; st.textContent = 'Pega primero el SKU o las notas del producto.'; return; }
  const res = extractRaw(raw, extractOpts($('#raw-cat').value));
  if (!res.cat) { st.className = 'status bad'; st.textContent = 'No se pudo detectar la categoría. Elígela en la lista y vuelve a extraer.'; return; }
  const c = CATS[res.cat];
  state.cat = res.cat; state.v = { ...res.fields }; state.mtShort = false; state.aiFlags = {}; state.aiSuggest = [];
  const dictNear = [];
  if (Normalization.dictionarySuggestions) {
    const d = extractOpts(res.cat).dic;
    [['marca',d.marcas],['principio',d.principios],['laboratorio',d.labs]].forEach(([field, entries]) => {
      const rawVal = res.fields[field];
      if (!rawVal) return;
      const suggestions = Normalization.dictionarySuggestions(rawVal, entries, { threshold: 0.88, max: 1 });
      if (suggestions[0] && !suggestions[0].exact) dictNear.push(`${field}: ¿quizá ${suggestions[0].canon}?`);
    });
  }
  renderCats(); renderForm(); renderOutputs(); renderAiSuggest();
  const found = c.fields.filter(f => res.fields[f.key]).map(f => f.label);
  st.className = 'status';
  st.textContent = `Categoría: ${c.name}${res.ambiguous ? ` (también podría ser ${CATS[res.ambiguous].name})` : ''}. Campos encontrados: ${found.join(', ') || 'ninguno'}.`
    + (res.leftover.length ? ` Sin asignar: ${res.leftover.join(' ')}.` : '') + (res.notes.length ? ' ' + res.notes.join(' ') : '') + (dictNear.length ? ' Sugerencias del diccionario: ' + dictNear.join(' · ') + ' Verifica antes de aplicar.' : '') + ' Revisa antes de usar.';
});
['marcas', 'principios', 'labs'].forEach(k => {
  $('#dic-' + k).value = state.dic[k];
  $('#dic-' + k).addEventListener('input', e => { state.dic[k] = e.target.value; saveDic(); });
});
$('#dic-pos').checked = !!state.dic.pos;
$('#dic-pos').addEventListener('change', e => { state.dic.pos = e.target.checked; saveDic(); });
$('#dic-learn').addEventListener('click', () => {
  if (!state.lote.length) { toast('No hay productos.'); return; }
  const keep = keepSet(), add = { marcas: new Set(), principios: new Set(), labs: new Set() };
  state.lote.forEach(it => {
    const v = computeFor(it.cat, it.v, keep).vt.v;
    if (v.marca) add.marcas.add(v.marca);
    if (v.principio) v.principio.split(/\s*,\s*/).forEach(x => { if (x) add.principios.add(x); });
    const lab = v.laboratorio || v.fabricante; if (lab) add.labs.add(lab);
  });
  let n = 0;
  Object.entries(add).forEach(([k, set]) => {
    const have = new Set(parseDic(state.dic[k]).flatMap(e => [e.alias.toLowerCase(), e.canon.toLowerCase()]));
    const lines = [...set].filter(x => !have.has(x.toLowerCase()));
    if (!lines.length) return;
    state.dic[k] = (state.dic[k].trim() ? state.dic[k].trim() + '\n' : '') + lines.join('\n');
    $('#dic-' + k).value = state.dic[k]; n += lines.length;
  });
  saveDic(); toast(n ? `${n} entradas nuevas en el diccionario` : 'No hay entradas nuevas');
});

/* Carga masiva */
const MAX_ROWS = 2000;
$('#bulk-tpl-cat').innerHTML = catOptions;
$('#bulk-def').innerHTML = `<option value="">Detectar automáticamente (solo datos crudos)</option>` + catOptions;

function applyBulkText(text, name) {
  const st = $('#bulk-status');
  const res = parseBulk(text, $('#bulk-def').value);
  if (!res.rows.length) {
    state.bulk = null; renderBulk();
    st.className = 'status bad';
    st.textContent = 'No se encontraron productos. Revisa que el archivo tenga una fila de encabezados y al menos un producto.';
    return;
  }
  let rows = res.rows, extra = '';
  if (rows.length > MAX_ROWS) { rows = rows.slice(0, MAX_ROWS); extra = ` Se leyeron solo las primeras ${MAX_ROWS} filas.`; }
  const pend = rows.filter(r => r.pending).length;
  const done = extractRows(rows, $('#bulk-def').value, extractOpts(null));
  state.bulkMode = 'actualizar';
  state.bulk = { file: name, rows, ignored: res.ignored, skippedExample: res.skippedExample };
  st.className = 'status';
  const preFix = (Knowledge && Knowledge.settings().autoCorrect === false) ? 0 : rows.filter(r => r.cat && !r.error && r.v).reduce((n, r) => n + autoFix(r.cat, r.v, keepSet()).changes.length, 0);
  st.textContent = `Archivo leído: ${name}.${extra}` + (pend ? ` De ${pend} filas con datos crudos, ${done} se procesaron con reglas. Revisa la columna "Sin asignar".` : '') + (preFix ? ` Al agregar se corregirán automáticamente ${preFix} valores de formato (concentración, volumen, forma, presentación y vía); quedan en «Se corrigieron solas» y se pueden revertir.` : '');
  renderBulk();
}
async function loadBulk(file) {
  const st = $('#bulk-status');
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { st.className = 'status bad'; st.textContent = 'El archivo pesa más de 5 MB. Divídelo en partes.'; return; }
  try {
    const buf = await file.arrayBuffer();
    let text;
    try { text = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (e) { text = new TextDecoder('windows-1252').decode(buf); }
    state.bulkText = text; state.bulkName = file.name;
    applyBulkText(text, file.name);
  } catch (e) {
    st.className = 'status bad'; st.textContent = 'No se pudo leer el archivo.';
  }
}
function renderBulk() {
  const box = $('#bulk-preview'), b = state.bulk;
  if (!b) { box.innerHTML = ''; return; }
  const keep = keepSet();
  const ev = b.rows.map(row => row.error ? { row, kind: 'error' } : { row, kind: 'ready', ...evalItem(row, keep) });
  const ready = ev.filter(x => x.kind === 'ready'), errs = ev.filter(x => x.kind === 'error');
  const complete = ready.filter(x => x.tag[0] === 'ok').length;
  const missing = ready.filter(x => !x.res.mg.blocked && x.res.title.missing.length).length;
  const blocked = ready.filter(x => x.res.mg.blocked).length;
  const qualityReview = ready.filter(x => x.quality.status !== 'listo').length;
  const stat = (n, l) => `<span class="stat"><b>${n}</b> ${l}</span>`;
  const notes = [];
  if (b.ignored.length) notes.push(`Columnas ignoradas: ${esc(b.ignored.join(', '))}.`);
  if (b.skippedExample) notes.push('Se omitió la fila de ejemplo de la plantilla.');
  const aiCand = bulkAiCandidates();
  const shown = ev.slice(0, 100);
  const plan = new Map(bulkPlan().map(p => [p.row, p]));
  const planTag = row => {
    const p = plan.get(row); if (!p || p.kind === 'nueva') return '';
    if (p.kind === 'omitida') return '<div><span class="tag tag--quiet">Se omite: el SKU ya existe</span></div>';
    if (p.kind === 'categoria') return '<div><span class="tag tag--warn">No se actualiza: el SKU ya existe en otra categoría</span></div>';
    const ch = p.changed.concat(p.filled).map(c => fieldName(p.existing.cat, c.field)), kp = p.kept.map(c => fieldName(p.existing.cat, c.field));
    return `<div><span class="tag tag--info">Actualiza un producto existente</span> <span class="hint">${ch.length ? 'Cambia: ' + esc(ch.join(', ')) + '.' : 'Sin cambios.'}${kp.length ? ' Conserva el tuyo en: ' + esc(kp.join(', ')) + '.' : ''}</span></div>`;
  };
  const dupes = [...plan.values()].filter(p => p.kind !== 'nueva').length;
  if (dupes) notes.push(`<b>${dupes} fila(s) coinciden con productos que ya tienes.</b> <label for="bulk-mode">Si el SKU ya existe:</label> <select id="bulk-mode">${Object.entries(Bulk.UPDATE_MODES).map(([k, l]) => `<option value="${k}"${(state.bulkMode || 'actualizar') === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select><br><span class="hint">Nunca se pisan la receta, la alta especialidad, la leyenda ni las indicaciones, posología, población y contraindicaciones: si el producto ya tiene un valor distinto, se conserva el tuyo.</span>`);
  const rowHTML = x => {
    const row = x.row, cat = row.cat ? CATS[row.cat] : null;
    if (x.kind === 'error') return `<tr><td>${row.n}</td><td>${esc(row.sku)}</td><td>${cat ? cat.emoji + ' ' + esc(cat.name) : ''}</td><td class="raw">${esc(row.raw)}</td><td><span class="tag tag--bad">${esc(row.error)}</span></td></tr>`;
    return `<tr><td>${row.n}</td><td>${esc(row.sku)}</td><td>${x.res.c.emoji} ${esc(x.res.c.name)}</td><td class="t">${esc(x.res.title.title)}${row.note ? `<div class="hint">Sin asignar: ${esc(row.note)}</div>` : ''}${planTag(row)}${row.sugg && row.sugg.length ? `<div class="hint">Sugerencias de IA: ${esc(row.sugg.map(s => s.campo + ': ' + s.valor).join('; '))}</div>` : ''}</td><td>${tagsHTML(x)}</td></tr>`;
  };
  box.innerHTML = `
    <div class="summary">${stat(b.rows.length, 'filas')}${stat(complete, 'completas')}${stat(missing, 'con datos faltantes')}${stat(blocked, 'con Magento bloqueado')}${stat(qualityReview, 'por revisar en calidad')}${stat(errs.length, 'con error')}</div>
    ${notes.map(n => `<div class="note note--info"><p>${n}</p></div>`).join('')}
    <div class="tablewrap"><table>
      <thead><tr><th>Fila</th><th>SKU</th><th>Categoría</th><th>Título o datos crudos</th><th>Estado</th></tr></thead>
      <tbody>${shown.map(rowHTML).join('')}</tbody></table></div>
    ${ev.length > shown.length ? `<p class="hint">Se muestran las primeras 100 filas de ${ev.length}. Todas se procesan al agregar.</p>` : ''}
    ${b.running ? `<p class="status" role="status">${esc(b.progress)}</p>` : ''}
    ${(b.rows.some(r => r.sugg && r.sugg.length)) ? `<label class="check" style="margin-top:10px"><input type="checkbox" id="bulk-apply-sugg" ${b.applySugg ? 'checked' : ''}><span>Aplicar las sugerencias de IA (marca, laboratorio y tipo) al agregar. Quedan marcadas como «IA sin confirmar».</span></label>` : ''}
    <div class="actions">
      ${aiCand.length && !b.running ? `<button class="btn btn--ai" data-bulk="ai">Completar ${aiCand.length} filas con IA (≈${Math.ceil(aiCand.length / AI.BATCH)} llamadas)</button>` : ''}
      ${b.running ? `<button class="btn" data-bulk="cancel">Detener</button>` : ''}
      <button class="btn btn--primary" data-bulk="add" ${ready.length && !b.running ? '' : 'disabled'}>Agregar ${ready.length} a Productos</button>
      <button class="btn btn--quiet" data-bulk="discard" ${b.running ? 'disabled' : ''}>Descartar archivo</button>
    </div>`;
}
/* Carga masiva: correcciones de formato automáticas (concentración, volumen, forma, presentación y vía). Respeta el ajuste de correcciones seguras de Conocimiento. */
function bulkAutoFix(item) {
  if (Knowledge && Knowledge.settings().autoCorrect === false) return [];
  const r = autoFix(item.cat, item.v, keepSet());
  item.v = r.raw;
  return r.changes.map(c => ({ field: c.field, original: c.from, corrected: c.to, rule: c.rule, reason: `Formato: «${c.from}» se escribe «${c.to}».`, knowledgeId: '', confidence: 1, level: 3, kind: 'format' }));
}
/* Qué haría la carga con cada fila (nueva, actualiza un SKU que ya existe, se omite o cambia de categoría). */
const bulkPlan = () => (state.bulk && Bulk) ? Bulk.planRows(state.bulk.rows.filter(r => r.cat && !r.error), state.lote, state.bulkMode || 'actualizar') : [];
const fieldName = (cat, key) => { const c = CATS[cat]; const f = c && c.fields.find(x => x.key === key); return f ? f.label : key; };
function bulkAdd() {
  const b = state.bulk; if (!b) return;
  const ok = b.rows.filter(r => r.cat && !r.error);
  if (!ok.length) { toast('No hay filas listas para agregar.'); return; }
  const mode = state.bulkMode || 'actualizar', plan = new Map(bulkPlan().map(p => [p.row, p]));
  let added = 0, updated = 0, skipped = 0, nFix = 0; const learned = [], bulkFixes = [];
  ok.forEach(r => {
    const pl = plan.get(r) || { kind: 'nueva' };
    if (pl.kind === 'omitida' || pl.kind === 'categoria') { skipped++; return; }
    const v = Bulk.sinConfirmaciones(r.v), ai = { ...(r.ai || {}) };
    if (b.applySugg) (r.sugg || []).forEach(s => { if (!v[s.campo]) { v[s.campo] = s.valor; ai[s.campo] = 'sugerido'; } });
    const item = { id: uid(), sku: r.sku, img: r.img || '', cat: r.cat, v, ai, createdAt: new Date().toISOString() };
    const auto = bulkAutoFix(item);
    const fixes = (Knowledge && Knowledge.settings().autoCorrect ? Knowledge.safeCorrections(item) : []).concat(auto);
    if (fixes.length && Knowledge && Knowledge.applyCorrections) item.v = Knowledge.applyCorrections(item.v, fixes);
    /* Si el SKU ya existe, el archivo solo cambia lo que trae; los campos protegidos y todo lo que el archivo no trae se conservan. */
    let final = item, fields = null;
    if (pl.kind === 'actualiza') {
      const m = Bulk.mergeUpdate(pl.existing.v, item.v, mode);
      fields = m.changed.concat(m.filled).map(c => c.field);
      const nai = { ...(pl.existing.ai || {}) }; fields.forEach(k => { delete nai[k]; });
      Object.entries(ai).forEach(([k, val]) => { if (fields.includes(k)) nai[k] = val; });
      final = { ...pl.existing, v: m.v, ai: nai, img: item.img || pl.existing.img || '' };
    }
    if (fixes.length) { bulkFixes.push({ fixes, item: final }); nFix += fixes.length; }
    learned.push(final);
    final.provenance = Anomalies.provenanceFor(final, pl.kind === 'actualiza' ? pl.existing.provenance : undefined);
    if (pl.kind === 'actualiza') {
      const idx = state.lote.findIndex(x => x.id === pl.existing.id);
      state.lote[idx] = final; state.audit.push(Anomalies.event('producto_actualizado_masivo', final, { fields: fields.length ? fields : undefined, modo: mode })); updated++;
    } else { state.lote.push(final); state.audit.push(Anomalies.event('producto_agregado_masivo', final)); added++; }
  });
  state.audit = trimAudit(state.audit); persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit); saveQualitySnapshot('carga_masiva');
  const bulkSynced = catalogSync(learned.filter(x => x.sku));
  if (Knowledge) (async () => { for (const x of bulkFixes) await Knowledge.commitCorrections(x.fixes, x.item); await learn(learned, { source: 'csv' }); })().catch(err => { if (window.console) console.error(err); });
  b.rows = b.rows.filter(r => !(r.cat && !r.error));
  const left = b.rows.length;
  if (!left) { state.bulk = null; $('#bulk-status').textContent = ''; }
  state.loteFilter = 'todos'; state.loteShown = 50; state.lotePage = 0;
  renderBulk(); renderLote();
  toast(`${added} agregados${updated ? `, ${updated} actualizados por SKU` : ''}${skipped ? `, ${skipped} omitidos (SKU que ya existe o cambia de categoría)` : ''}${nFix ? `. Se corrigieron ${nFix} valores automáticamente (ver «Se corrigieron solas» en Productos)` : ''}${left ? `. ${left} filas siguen pendientes de revisión.` : ''}`);
  renderCatalog(); if (bulkSynced.length) setTimeout(() => toast('Los productos nuevos ya están en el catálogo. Revisa sus complementos en Catálogo, con «Revisar pendientes».'), 1500);
}
/* Antes de actualizar productos que ya existen, se pide confirmación con el conteo. */
async function bulkConfirmAdd() {
  const up = bulkPlan().filter(p => p.kind === 'actualiza' && (p.changed.length || p.filled.length));
  if (!up.length) return bulkAdd();
  const nuevas = bulkPlan().filter(p => p.kind === 'nueva').length;
  const ok = await confirmDialog({ title: `¿Actualizar ${up.length === 1 ? '1 producto que ya existe' : up.length + ' productos que ya existen'}?`, message: `Se actualizará solo lo que trae el archivo (${up.reduce((n, p) => n + p.changed.length + p.filled.length, 0)} campos). Lo que el archivo no trae se conserva, y la receta, la alta especialidad, la leyenda y los textos de indicaciones, posología, población y contraindicaciones nunca se pisan. Si cambian datos de un producto aprobado, su aprobación se retira.${nuevas ? ` Además se agregarán ${nuevas} nuevo(s).` : ''}`, confirmLabel: `Actualizar ${up.length}${nuevas ? ' y agregar ' + nuevas : ''}` });
  if (ok) bulkAdd();
}
document.addEventListener('change', e => { const z = e.target.closest && e.target.closest('#bulk-mode'); if (z) { state.bulkMode = z.value; renderBulk(); } });
$('#bulk-pick').addEventListener('click', () => $('#bulk-file').click());
$('#bulk-file').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) loadBulk(f); e.target.value = ''; });
$('#bulk-def').addEventListener('change', () => { if (state.bulkText) applyBulkText(state.bulkText, state.bulkName); });
$('#bulk-tpl').addEventListener('click', () => {
  const id = $('#bulk-tpl-cat').value;
  saveFile(`plantilla-${id}.csv`, '\uFEFF' + toSheet(templateRows(id), ','));
});
const bulkSec = $('#masiva');
['dragenter', 'dragover'].forEach(ev => bulkSec.addEventListener(ev, e => { e.preventDefault(); bulkSec.classList.add('drag'); }));
['dragleave', 'drop'].forEach(ev => bulkSec.addEventListener(ev, e => { e.preventDefault(); bulkSec.classList.remove('drag'); }));
bulkSec.addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) loadBulk(f); });

/* Meta etiquetas, alt y exportación a Magento */
const SEPS = [[' | ', 'Barra vertical ( | )'], [' - ', 'Guion ( - )'], ['. ', 'Punto ( . )'], [', ', 'Coma ( , )'], [' ', 'Espacio']];
const saveExp = () => store.set('fichas.exp.v2', state.exp);
const saveMc = () => store.set('fichas.mc.v1', state.mc);
const saveMeta = () => { state.metaRev++; return store.set('fichas.meta.v2', state.meta); };
const clone = o => JSON.parse(JSON.stringify(o));

function metaBlock(label, o, key, copy, hint) {
  return `<div id="meta-${key}"><h3>${label}</h3>
    <div class="desc">${o.text ? esc(o.text) : '<span class="empty-final">Sin contenido</span>'}</div>
    ${hint ? `<p class="hint">${hint}</p>` : ''}
    <div class="meta-row"><span class="${o.max ? (o.over ? 'count-off' : 'count-ok') : ''}">${o.len} caracteres${o.max ? ` de ${o.max}` : ''}</span>
    ${copy ? `<button class="btn" data-copy="${key}" ${o.text ? '' : 'disabled'}>Copiar</button>` : ''}</div></div>`;
}
const metaNotes = m => (m.notes || []).length ? `<div class="note note--info"><p>${m.notes.map(esc).join(' ')}</p></div>` : '';
/* Meta title largo: sugerencia de versión corta (la persona decide) o aviso de que ya se acortó. */
function metaShortUI(m) {
  const mt = m.mt, drop = x => x.map(d => '«' + esc(d) + '»').join(', ');
  if (mt.shortened) return `<div class="note note--info" id="meta-short"><p><strong>Se usa la versión corta</strong> (${mt.len} de ${mt.max} caracteres)${mt.autoShort ? ', por la configuración de esta categoría' : ''}. Se omitió ${drop(mt.short.dropped)}. Texto completo (${mt.original.length}): ${esc(mt.original)}</p>${mt.autoShort ? '' : '<button type="button" class="btn btn--quiet" data-mtshort="off">Volver al texto completo</button>'}</div>`;
  if (mt.short) return `<div class="note note--info" id="meta-short"><p><strong>Versión corta sugerida</strong> (${mt.short.len} de ${mt.max} caracteres): ${esc(mt.short.text)}<br>Se omitiría ${drop(mt.short.dropped)}.</p><button type="button" class="btn" data-mtshort="on">Usar versión corta</button></div>`;
  return '';
}
const metaWarns = m => m.warns.length ? `<div class="note note--warn"><p><strong>Revisar</strong></p><ul>${m.warns.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : '';
const SEV_LABEL = { error: 'Error', warning: 'Aviso', info: 'Informativo' };
const seoStatusCls = st => ({ critico: 'bad', revisar: 'warn', pendiente: 'info', listo: 'ok', sin_evaluar: 'info' }[st] || 'info');
const s360Cls = b => ({ excelente: 'ok', buena: 'ok', revisar: 'warn', critica: 'bad', bloqueado: 'bad' }[b] || 'info');
const s360Tag = r => r && r.global ? `<span class="tag tag--${s360Cls(r.global.band)}" title="${esc(r.global.explain)}">360° ${r.global.score == null ? '—' : r.global.score}</span>` : '';
const pts = n => String(Math.round(n * 10) / 10);
function seoRuleHTML(x) {
  const lines = [
    `<div><span class="seo-k">Resultado:</span> ${esc(x.resultado)}</div>`,
    `<div><span class="seo-k">Severidad:</span> ${SEV_LABEL[x.severidadEfectiva] || x.severidadEfectiva} · ${esc(x.confirmacion)}${x.bloquea ? ' · bloquea' : ''}${x.peso ? ` · ${pts(x.obtenidos)}/${pts(x.posibles)} pts` : ' · no puntúa'}</div>`,
    x.explicacion ? `<div><span class="seo-k">Explicación:</span> ${esc(x.explicacion)}</div>` : '',
    x.accion ? `<div><span class="seo-k">Acción:</span> ${esc(x.accion)}</div>` : ''
  ].join('');
  const tgt = (x.estado === 'error' || x.estado === 'pendiente') ? UX.targetFor({ reglaIds: [x.id], fuentes: ['seo'], campos: (x.datos && x.datos.faltantes) || [] }, uxCtx()) : null;
  const go = tgt && tgt.kind !== 'axis' ? ` <button type="button" class="btn btn--quiet" data-goto="${regGoto(tgt)}">${esc(tgt.button)}</button>` : '';
  return `<li class="seo-rule seo-rule--${x.estado}"><div class="seo-rule-head"><span class="seo-sym" aria-label="${esc((SEO.ESTADO_LABEL || {})[x.estado] || x.estado)}">${x.simbolo}</span> <code>${esc(x.id)}</code> ${esc(x.regla)}${go}</div>${lines}</li>`;
}
function seoSectionHTML(sec) {
  const open = state.seoOpen[sec.componente] ? ' open' : '';
  const head = sec.componente === 'magento' ? `${sec.simbolo} ${esc(sec.label)}`
    : sec.evaluable
    ? `${sec.simbolo} ${esc(sec.label)} · ${pts(sec.obtenidos)}/${pts(sec.posibles)} pts`
    : `${sec.simbolo} ${esc(sec.label)} · ${esc(sec.motivo || 'No evaluable')}`;
  return `<details class="plain seo-sec" data-seoopen="${sec.componente}"${open}><summary>${head}</summary>`
    + (sec.texto != null && sec.componente !== 'content' && sec.componente !== 'consistency' ? `<p class="hint">${sec.texto ? esc(sec.texto) : 'Sin texto'}${sec.limite ? ` (${sec.longitud} de ${sec.limite} caracteres)` : ''}</p>` : '')
    + `<ul class="seo-rules">${sec.rules.map(seoRuleHTML).join('')}</ul></details>`;
}
function panelSeo(ev) {
  if (!ev) return '';
  if (ev.score.total == null) return `<div class="seo-box"><div class="seo-head"><strong>SEO Score</strong> <span class="tag tag--info">${esc(ev.statusLabel)}</span></div><p class="hint">Captura datos del producto para evaluarlo.</p></div>`;
  const ex = SEO.explainScore(ev);
  const keys = ['title', 'metaTitle', 'metaDescription', 'alt', 'content', 'consistency'];
  const why = `<details class="plain seo-sec" data-seoopen="why"${state.seoOpen.why ? ' open' : ''}><summary>¿Por qué obtuve este score?</summary>
    <p class="hint">${esc(ex.formula)}</p>
    <p><strong>${ex.total}/100</strong> = ${pts(ex.puntos.obtenidos)} puntos obtenidos de ${pts(ex.puntos.posibles)} posibles.</p>
    <ul class="seo-rules">${ex.componentes.map(c => `<li><strong>${esc(c.label)}:</strong> ${c.evaluable ? `${pts(c.obtenidos)} de ${pts(c.posibles)} pts` : 'No evaluable'}</li>`).join('')}</ul>
    ${ex.incumplidas.length ? `<p><strong>Reglas incumplidas</strong></p><ul class="seo-rules">${ex.incumplidas.map(x => `<li><code>${esc(x.id)}</code> ${esc(x.regla)}<div><span class="seo-k">Severidad:</span> ${SEV_LABEL[x.severidad] || x.severidad} · ${esc(x.confirmacion)} · ${pts(x.obtenidos)}/${pts(x.posibles)} pts</div><div><span class="seo-k">Acción:</span> ${esc(x.accion)}</div></li>`).join('')}</ul>` : '<p class="hint">No hay reglas incumplidas.</p>'}
  </details>`;
  const mag = ev.magento && ev.magento.rules.some(x => x.estado === 'error' || x.estado === 'pendiente') ? seoSectionHTML(Object.assign({}, ev.magento, { evaluable: true, obtenidos: 0, posibles: 0, label: 'Magento (no puntúa)' })) : '';
  return `<div class="seo-box">
    <div class="seo-head"><strong>SEO Score</strong> <span class="seo-total">${ev.score.total}/100</span> <span class="tag tag--${seoStatusCls(ev.status)}">${esc(ev.statusLabel)}</span></div>
    <p class="hint">Solo con reglas existentes y verificables. No usa volumen de búsqueda, CTR, ranking ni datos de competencia.${ev.context.confirmada ? '' : ' La estructura de meta de esta categoría es provisional: sus reglas pesan la mitad.'}</p>
    ${keys.map(k => seoSectionHTML(ev[k])).join('')}${mag}${why}
  </div>`;
}
/* ---- Fase 9: EVALUACIÓN DEL PRODUCTO (Health, SEO, Contenido, Magento y Score 360°) ---- */
const AXIS_LABEL = { health: 'Health', seo: 'SEO', content: 'Contenido', magento: 'Magento' };
const evalRecs = (a, axis) => ((a.s360 && a.s360.recommendations) || []).filter(r => r.fuentes.includes(axis));
function recItemHTML(r, axis) {
  const t = UX.targetFor(r, uxCtx());
  const btn = t ? ` <button type="button" class="btn btn--quiet" data-goto="${regGoto(t)}">${esc(t.button)}</button>` : '';
  return `<li class="seo-rule seo-rule--${r.severidad === 'error' ? 'error' : 'pendiente'}"><div class="seo-rule-head"><span class="tag tag--${r.prioridad <= 3 ? 'bad' : r.prioridad <= 5 ? 'warn' : 'info'}">${esc(r.claseLabel)}</span> ${esc(r.texto)}${btn}</div>`
    + (r.detalles && r.detalles.length ? `<div><span class="seo-k">Detalle:</span> ${esc(r.detalles.join(' · '))}</div>` : '')
    + (axis && r.fuentes.length > 1 ? `<div><span class="seo-k">También lo señalan:</span> ${r.fuentes.filter(f => f !== axis).map(f => esc(AXIS_LABEL[f])).join(', ')}</div>` : '')
    + `<details class="fwhy"><summary>¿Por qué?</summary>${explainOfRec(r)}</details></li>`;
}
function evalRecsHTML(list, axis) {
  if (!list.length) return '<p class="hint">Nada que corregir en este eje.</p>';
  return `<ul class="seo-rules">${list.map(r => recItemHTML(r, axis)).join('')}</ul>`;
}
function evalSection(key, head, body) {
  return `<details class="plain seo-sec" data-evalopen="${key}"${state.evalOpen[key] ? ' open' : ''}><summary>${head}</summary>${body}</details>`;
}
const whyFix = (why, fix) => `<p><strong>¿Por qué?</strong></p>${why}<p><strong>¿Qué debo corregir?</strong></p>${fix}`;
function panelEval(a) {
  if (!a) return '';
  const h = a.health, s = a.seo, c = a.content, m = a.magento, g = a.s360;
  const dimNames = Health.DIMENSIONS || {};
  const healthBody = whyFix(
    `<p>${esc(h.explain || '')}</p><ul class="seo-rules">${Object.entries(h.dimensions || {}).map(([k, v]) => `<li><strong>${esc(dimNames[k] || k)}:</strong> ${Math.round(v)}/100</li>`).join('')}</ul><p class="hint">Health mide la calidad de los datos: errores pesan 20 puntos, avisos 6 e informativos 1.</p>`,
    evalRecsHTML(evalRecs(a, 'health'), 'health'));
  let seoBody;
  if (!s || s.score.total == null) seoBody = '<p class="hint">Captura datos del producto para evaluar el SEO.</p>';
  else {
    const ex = SEO.explainScore(s);
    seoBody = whyFix(`<p>${esc(ex.formula)}</p><ul class="seo-rules">${ex.componentes.map(x => `<li><strong>${esc(x.label)}:</strong> ${x.evaluable ? `${pts(x.obtenidos)} de ${pts(x.posibles)} pts` : 'No evaluable'}</li>`).join('')}</ul><p><button class="linkbtn" data-gotab="meta">Ver el detalle completo del SEO en «Meta y alt»</button></p>`,
      evalRecsHTML(evalRecs(a, 'seo'), 'seo'));
  }
  let contentBody;
  if (!c || c.score.total == null) contentBody = '<p class="hint">Captura datos del producto para evaluar el contenido.</p>';
  else {
    const ex = Content.explainScore(c);
    contentBody = whyFix(`<p>${esc(ex.formula)}</p><ul class="seo-rules">${ex.dimensiones.map(x => `<li><strong>${esc(x.label)}:</strong> ${x.evaluable ? `${pts(x.obtenidos)} de ${pts(x.posibles)} pts` : 'No aplica'}</li>`).join('')}</ul>`
      + (ex.incumplidas.length ? `<ul class="seo-rules">${ex.incumplidas.map(x => `<li><code>${esc(x.id)}</code> ${esc(x.regla)}<div><span class="seo-k">Resultado:</span> ${esc(x.resultado)}</div></li>`).join('')}</ul>` : '<p class="hint">Todas las reglas de contenido aplicables se cumplen.</p>'),
      evalRecsHTML(evalRecs(a, 'content'), 'content'));
  }
  const checksHTML = list => list.length ? `<ul class="seo-rules">${list.map(x => `<li class="seo-rule seo-rule--${x.estado === 'bloqueo' ? 'error' : 'pendiente'}"><div class="seo-rule-head"><code>${esc(x.id)}</code> ${esc(x.nombre)}</div><div><span class="seo-k">Resultado:</span> ${esc(x.mensaje)}</div></li>`).join('')}</ul>` : '';
  const magBody = whyFix(
    `<p>${esc(m.explain)}</p>${checksHTML(m.blockers)}${checksHTML(m.warnings)}<p class="hint">${esc(m.formula)} Contrato: ${m.contract.columnas} columnas${m.contract.ok ? ', válido' : ', con errores'}.${m.pendientes.length ? ` Columnas pendientes (vacías): ${esc(m.pendientes.join(', '))}.` : ''}</p>`,
    evalRecsHTML(evalRecs(a, 'magento'), 'magento'));
  const rows = g.global.desglose.map(x => `<tr><td>${esc(x.label)}</td><td>${x.disponible ? x.valor : '—'}</td><td>${x.peso} %${x.disponible && x.pesoAplicado !== x.peso ? ` (aplica ${x.pesoAplicado} %)` : ''}</td><td>${x.disponible ? x.aporte : '—'}</td></tr>`).join('');
  const recs = g.recommendations;
  const globalBody = whyFix(
    `<p>${esc(g.global.explain)}</p><div class="tablewrap"><table class="eval-table"><thead><tr><th>Eje</th><th>Valor</th><th>Peso</th><th>Aporte</th></tr></thead><tbody>${rows}</tbody></table></div><p class="hint">${esc(g.global.formula)}</p>`,
    recs.length ? `<ol class="seo-rules">${recs.map(r => recItemHTML(r, null)).join('')}</ol>` : '<p class="hint">Sin recomendaciones: la ficha cumple todo lo evaluado.</p>');
  const num = v => v == null ? '—' : `${v}/100`;
  return `<div class="seo-box eval-box"><div class="seo-head"><strong>Evaluación del producto</strong> ${s360Tag(g)}</div>
    <p class="hint">Cada eje se calcula con reglas verificables, sin IA. Abre uno para ver por qué y qué corregir.</p>
    ${evalSection('health', `Health ${num(h.score)} · ${esc(h.band || '')}`, healthBody)}
    ${evalSection('seo', `SEO ${num(s && s.score.total)} · ${esc(s ? s.statusLabel : 'sin evaluar')}`, seoBody)}
    ${evalSection('content', `Contenido ${num(c && c.score.total)} · ${esc(c ? c.statusLabel : 'sin evaluar')}`, contentBody)}
    ${evalSection('magento', `Magento: ${esc(m.stateLabel)} · diagnóstico ${m.score}/100`, magBody)}
    ${evalSection('s360', `Score 360°: ${g.global.score == null ? '—' : g.global.score + '/100'} · ${esc(g.global.bandLabel)}`, globalBody)}
  </div>`;
}
function panelMeta(r) {
  const m = r.meta;
  return (m.confirmed ? '' : `<div class="note note--info"><p>La estructura de meta de esta categoría no está confirmada. En el CSV de Magento, meta_title, meta_description y short_description van vacías. Configúrala en <button class="linkbtn" data-setopen="magento">Ajustes, pestaña Magento</button>. <button class="linkbtn why" data-why="metaunconf">¿Por qué?</button></p></div>`)
    + metaWarns(m) + metaNotes(m)
    + metaBlock('Meta title', m.mt, 'mt', true) + metaShortUI(m)
    + metaBlock('Meta description', m.md, 'md', true, 'En el CSV de Magento, short_description lleva este mismo texto.')
    + metaBlock('Alt de la imagen principal', m.alt, 'alt', true, 'Va en base_image_label.');
}

function expOpts() { return { attr: state.exp.attr, incFaltantes: state.exp.incF, excLenguaje: state.exp.excL, incIA: state.exp.incIA, relations: state.exp.incRel !== false, catalogCross: Catalog.crosssellMap(state.catalog), knownSkus: Catalog.knownSkus(state.catalog), relOver: Catalog.relOver(state.catalog), catalogRel: Catalog.relPool(state.catalog) }; }
/* Lo que se exporta respeta el filtro de «Creados desde / hasta» (el mismo de Productos). Sin fechas, se exporta todo. */
const exportLote = () => (state.loteFrom || state.loteTo) ? state.lote.filter(it => { const d = createdOf(it); return d && (!state.loteFrom || d >= state.loteFrom) && (!state.loteTo || d <= state.loteTo); }) : state.lote;
function currentBatch() { return magentoBatch(exportLote(), keepSet(), state.meta, expOpts()); }
function syncExportDates() {
  const f = $('#exp-from'), t = $('#exp-to'), n = $('#exp-dates-note'), c = $('#exp-clear'); if (!f) return;
  f.value = state.loteFrom; t.value = state.loteTo; c.hidden = !(state.loteFrom || state.loteTo);
  const k = exportLote().length;
  n.textContent = state.loteFrom || state.loteTo ? `Se exportan solo los productos creados ${state.loteFrom && state.loteTo ? (state.loteFrom === state.loteTo ? `el ${dmy(state.loteFrom)}` : `del ${dmy(state.loteFrom)} al ${dmy(state.loteTo)}`) : state.loteFrom ? `desde el ${dmy(state.loteFrom)}` : `hasta el ${dmy(state.loteTo)}`}: ${k} de ${state.lote.length} en Productos. Los que no tienen fecha de creación quedan fuera.` : 'Sin fechas se exportan todos los productos. Es el mismo filtro «Creados» de Productos.';
}
function renderExport(assessed) {
  syncExportDates();
  if (state.plat === 'mc') renderMc();
  const box = $('#exp-summary'), dl = $('#exp-dl'), cp = $('#exp-copy');
  if (!state.lote.length) { box.innerHTML = `<div class="empty-state"><p><strong>No hay productos listos para exportar.</strong></p><p class="hint">Agrega productos y aquí verás cuántos están listos, con advertencias o bloqueados.</p><div class="actions"><button type="button" class="btn" data-nav-go="captura">Agregar producto</button></div></div>`; dl.disabled = true; cp.disabled = true; return; }
  const ex = currentBatch(), e = ex.excluded, reasons = [], notes = [];
  if (ex.contract && !ex.contract.ok) reasons.push(`El contrato CSV de Magento no es válido: ${ex.contract.errors.slice(0, 3).join(' | ')}`);
  else notes.push(`Contrato Magento: ${ex.header.length} columnas por fila; coma solo como separador de columnas en los campos de texto generados.`);
  if (e.sinSku) reasons.push(`${e.sinSku} sin SKU. Magento necesita el SKU para ubicar el producto.`);
  if (e.bloqueadas) reasons.push(`${e.bloqueadas} con la descripción de Magento bloqueada, por ejemplo sin declarar receta.`);
  if (e.faltantes) reasons.push(`${e.faltantes} con datos faltantes. Activa "Incluir filas con datos faltantes" si quieres exportarlas.`);
  if (e.lenguaje) reasons.push(`${e.lenguaje} con avisos de lenguaje.`);
  if (e.ia) reasons.push(`${e.ia} con datos de IA sin confirmar (sugeridos o leídos de fotos). Confírmalos en Productos o activa la opción para incluirlos.`);
  if (e.duplicadas) reasons.push(`${e.duplicadas} SKU repetidos. Se exporta el último de cada uno.`);
  if (ex.relations && state.exp.incRel !== false) { const r = ex.relations; if (r.upsell + r.related + r.crosssell) notes.push(`Relacionados en el CSV: ${r.upsell} con alternativas (upsell_skus), ${r.related} con relacionados (related_skus) y ${r.crosssell} con compatibles (crosssell_skus). Solo apuntan a SKU que se exportan en este mismo archivo.`); }
  if (e.sinFuente) notes.push(`${e.sinFuente} van sin sus textos de uso, beneficios o advertencias (o sin indicaciones y posología en medicamentos) porque nadie confirmó que vengan del empaque o que el medicamento sea OTC. El texto sigue guardado en la ficha. Confírmalo producto por producto, o por lote en Cambios masivos, para publicarlo.`);
  notes.push(state.meta.jsonld === false ? 'Interruptor de esquema (JSON-LD) apagado: las descripciones salen sin datos estructurados.' : `Interruptor de esquema (JSON-LD) activado: ${e.conEsquema || 0} descripciones terminan con bloques <script type="application/ld+json"> (FAQPage y, según la categoría, Drug, MedicalDevice o DietarySupplement). Se apaga en Ajustes.`);
  if (e.rxOtc) notes.push(`${e.rxOtc} medicamento(s) tienen «requiere receta» y «venta libre (OTC)» en Sí a la vez; revisa cuál es el correcto antes de importar.`);
  if (e.sinMeta) notes.push(`${e.sinMeta} van sin meta title, meta description ni short_description porque la estructura de su categoría no está confirmada.`);
  if (e.sinImagen) notes.push(`${e.sinImagen} van con base_image vacío. El alt viaja solo en base_image_label. Si en la prueba no se aplica, agrega la ruta de la imagen.`);
  if (e.mtLargos) notes.push(`${e.mtLargos} meta title superan el límite de caracteres. Abre el producto en la pestaña Meta y alt para usar la versión corta, o activa el acortamiento automático en Ajustes.`);
  if (e.mtCortos) notes.push(`${e.mtCortos} meta title van en su versión corta.`);
  if (e.mdCortas) notes.push(`${e.mdCortas} meta description se acortaron automáticamente (se omitieron bloques enteros, sin cortar palabras).`);
  if (e.altCortos) notes.push(`${e.altCortos} alt se acortaron automáticamente.`);
  if (e.altLargos) notes.push(`${e.altLargos} alt superan el límite de caracteres.`);
  if (state.exp.enc === 'cp1252' && ex.rows.length) {
    const lost = encodeCp1252(batchCsv(ex)).lost;
    if (lost) notes.push(`${lost} caracteres no existen en Windows-1252 y saldrían como "?". Usa UTF-8 o corrige esos textos.`);
  }
  const ass = assessed || assessLote();
  /* Las métricas (Health/SEO/Contenido/Magento/Score 360°) ya se muestran completas en Lote (#h-lote),
     con los mismos números (ass.magSum / ass.s360Sum). Aquí solo se referencian, no se repiten. */
  const readiness = `<div class="exp-compact">`
    + `<p>${ass.magSum.blocked ? `<strong>${esc(ass.magSum.blocked)}</strong> bloqueado(s) para Magento. ` : ''}Mismas métricas de Health, SEO, Contenido, Magento y Score 360° que en Productos.</p>`
    + `<a href="#h-lote">Ver el resumen completo en Productos</a>`
    + `</div>`;
  box.innerHTML = readiness + `<p><strong>${ex.rows.length} de ${ex.total}</strong> productos se exportan.${ex.rows.length ? '' : ' No hay productos listos para exportar.'}</p>`
    + (reasons.length ? `<div class="note note--warn"><p><strong>No se exportan</strong> <button class="linkbtn why" data-why="exportreasons">¿Por qué?</button></p><ul>${reasons.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '')
    + (notes.length ? `<div class="note note--info"><p><strong>Ten en cuenta</strong></p><ul>${notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
  dl.disabled = cp.disabled = !ex.rows.length;
}

function renderMetaPreview() {
  const id = state.metaEditCat, box = $('#meta-prev');
  const smp = (state.cat === id && hasAny(CATS[id])) ? state.v : (state.lote.find(x => x.cat === id) || {}).v;
  if (!smp) { box.innerHTML = `<p class="hint">Para ver la vista previa, captura un producto de esta categoría en el formulario o agrégalo a Productos.</p>`; return; }
  const r = computeFor(id, smp, keepSet(), state.meta);
  box.innerHTML = `<h3>Vista previa con un producto de ${esc(CATS[id].name)}</h3>` + metaWarns(r.meta)
    + metaBlock('Meta title', r.meta.mt, 'mt', false) + metaBlock('Meta description', r.meta.md, 'md', false) + metaBlock('Alt de la imagen principal', r.meta.alt, 'alt', false);
}
function renderMetaCfg() {
  const id = state.metaEditCat, c = CATS[id], cfg = state.meta.cats[id];
  const block = (k, label, hint) => `<div class="metablock"><h3 style="margin-top:0">${label}</h3>
    <div class="field"><label for="mtpl-${k}">Estructura, un bloque por línea</label>
      <textarea id="mtpl-${k}" data-mtpl="${k}" rows="4" spellcheck="false">${esc(cfg[k].tpl)}</textarea><p class="hint">${hint}</p></div>
    <div class="row2">
      <div class="field"><label for="msep-${k}">Separador entre bloques</label>
        <select id="msep-${k}" data-msep="${k}">${SEPS.map(([v, l]) => `<option value="${esc(v)}" ${v === cfg[k].sep ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field"><label for="mmax-${k}">Límite de caracteres</label>
        <input type="number" min="0" id="mmax-${k}" data-mmax="${k}" value="${Number(cfg[k].max) || 0}"></div>
    </div></div>`;
  const tokens = ['{seg1}', '{seg2}', '{seg3}', '{seg4}', '{titulo}', '{categoria}', '{tienda}', '{receta_txt}', '{tipo_seo}', '{variante_seo}', '{caracteristica1}', ...c.fields.map(f => `{${f.key}}`)];
  $('#meta-body').innerHTML = `
    <div class="row2">
      <div class="field"><label for="meta-tienda">Nombre de la tienda ({tienda})</label><input type="text" id="meta-tienda" value="${esc(state.meta.tienda)}" autocomplete="off"></div>
      <div class="field"><label for="meta-cat">Configurar la categoría</label><select id="meta-cat">${Object.entries(CATS).map(([k, x]) => `<option value="${k}" ${k === id ? 'selected' : ''}>${x.emoji} ${esc(x.name)}${state.meta.cats[k].confirmed ? '' : ' (sin confirmar)'}</option>`).join('')}</select></div>
    </div>
    <label class="check" style="margin:0 0 14px"><input type="checkbox" id="meta-jsonld" ${state.meta.jsonld === false ? '' : 'checked'}><span><strong>Interruptor de esquema (JSON-LD).</strong> Agrega al final del HTML de Magento un bloque FAQPage (todas las categorías) y, en medicamentos, dispositivos y suplementos, un segundo bloque Drug, MedicalDevice o DietarySupplement. Aplica a todas las categorías y a todas las exportaciones. ${state.meta.jsonld === false ? '' : '<strong>Está activado: los datos estructurados salen en cada ficha y en el CSV.</strong>'}</span></label>
    <p class="hint meta-tokens-hint">Cada línea es un bloque. Si falta un dato, la línea se omite. {seg1} a {seg4} son los segmentos del título optimizado. Agrega <code>:lc</code> para minúscula inicial, por ejemplo <code>{contenido:lc}</code>. Agrega <code>:o</code> para que un dato opcional no elimine la línea si falta. {receta_txt} da «con receta médica» si declaraste que sí requiere receta. Tokens de esta categoría: ${tokens.map(t => `<code>${esc(t)}</code>`).join(' ')}</p>
    ${block('mt', 'Meta title', 'Sin líneas, no se genera.')}
    <label class="check" style="margin:-4px 0 14px"><input type="checkbox" id="meta-auto" ${cfg.mt.auto !== false ? 'checked' : ''}><span>Acortar automáticamente el meta title, la meta description y el alt cuando superen el límite. Omite primero el bloque de la tienda y luego los últimos bloques; nunca corta palabras. Apagado, solo se sugiere (en el meta title).</span></label>
    ${block('md', 'Meta description', 'Se copia también a short_description.')}
    ${block('alt', 'Alt de la imagen principal', 'Describe lo que se ve en la imagen con marca, producto y presentación. Sin "imagen de", sin promesas y sin repetir palabras. Máximo 125 caracteres.')}
    <div class="actions">
      <button class="btn" data-meta="all">Copiar título y descripción meta a todas las categorías</button>
      <button class="btn btn--quiet" data-meta="reset">Restablecer esta categoría</button>
    </div>
    <label class="check" style="margin-top:14px"><input type="checkbox" id="meta-ok" ${cfg.confirmed ? 'checked' : ''}><span>Confirmo que la estructura de meta de esta categoría es la que usa la agencia de SEO.</span></label>
    <div id="meta-prev"></div>`;
  renderMetaPreview();
}
function metaInput(e) {
  const t = e.target, cfg = state.meta.cats[state.metaEditCat];
  if (t.dataset.mtpl) cfg[t.dataset.mtpl].tpl = t.value;
  else if (t.dataset.msep) cfg[t.dataset.msep].sep = t.value;
  else if (t.dataset.mmax) cfg[t.dataset.mmax].max = Math.max(0, parseInt(t.value, 10) || 0);
  else if (t.id === 'meta-tienda') state.meta.tienda = t.value;
  else if (t.id === 'meta-jsonld') { state.meta.jsonld = t.checked; saveMeta(); renderMetaCfg(); renderOutputs(); renderExport(); return; }
  else if (t.id === 'meta-ok') { cfg.confirmed = t.checked; }
  else if (t.id === 'meta-auto') { cfg.mt.auto = t.checked; cfg.md.auto = t.checked; cfg.alt.auto = t.checked; }
  else if (t.id === 'meta-cat') { state.metaEditCat = t.value; renderMetaCfg(); return; }
  else return;
  saveMeta(); renderMetaPreview(); renderOutputs(); renderExport();
}
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.seoopen) state.seoOpen[d.dataset.seoopen] = d.open; if (d && d.dataset && d.dataset.evalopen) state.evalOpen[d.dataset.evalopen] = d.open; }, true);
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-gotab]'); if (t) setTab(t.dataset.gotab); });
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-mtshort]'); if (!b) return;
  state.mtShort = b.dataset.mtshort === 'on';
  renderOutputs();
  notify(state.mtShort ? 'Se usará la versión corta del meta title. Guarda el producto para conservarlo.' : 'Se usará el texto completo del meta title.', 'ok');
});
$('#meta-body').addEventListener('input', metaInput);
$('#meta-body').addEventListener('change', metaInput);
$('#exp-attr').addEventListener('input', e => { state.exp.attr = e.target.value.trim(); saveExp(); renderExport(); });
$('#exp-enc').addEventListener('change', e => { state.exp.enc = e.target.value; saveExp(); renderExport(); });
$('#exp-incf').addEventListener('change', e => { state.exp.incF = e.target.checked; saveExp(); renderExport(); });
$('#exp-excl').addEventListener('change', e => { state.exp.excL = e.target.checked; saveExp(); renderExport(); });
$('#exp-ia').addEventListener('change', e => { state.exp.incIA = e.target.checked; saveExp(); renderExport(); });
$('#exp-rel').addEventListener('change', e => { state.exp.incRel = e.target.checked; saveExp(); renderExport(); });

/* ---------- Exportar a Merchant Center ---------- */
function mcFeed() {
  const lote = exportLote();
  const key = [lote.length, UX.hash(JSON.stringify(lote)), state.metaRev, state.keepText, state.mc.incF, state.mc.incIA].join('|');
  if (state._mcKey !== key) { state._mcFeed = merchantFeed(lote, keepSet(), state.meta, { incFaltantes: state.mc.incF, incIA: state.mc.incIA }); state._mcKey = key; }
  return state._mcFeed;
}
function renderMc() {
  const box = $('#mc-summary'); if (!box) return;
  const dl = $('#mc-dl'), cp = $('#mc-copy');
  $('#mc-incf').checked = !!state.mc.incF; $('#mc-ia').checked = !!state.mc.incIA; $('#mc-fmt').value = state.mc.fmt;
  if (!state.lote.length) { box.innerHTML = '<div class="empty-state"><p><strong>No hay productos listos para exportar.</strong></p><p class="hint">Agrega productos y aquí verás cuántos salen en el archivo.</p></div>'; dl.disabled = cp.disabled = true; return; }
  const f = mcFeed(), e = f.excluded, why = [], notes = [];
  if (e.sinSku) why.push(`${e.sinSku} sin SKU. Merchant Center necesita el id para ubicar el producto.`);
  if (e.faltantes) why.push(`${e.faltantes} con datos faltantes. Activa «Incluir filas con datos faltantes» si quieres exportarlas.`);
  if (e.sinDescripcion) why.push(`${e.sinDescripcion} sin título o sin descripción de Merchant Center.`);
  if (e.ia) why.push(`${e.ia} con datos de IA sin confirmar. Confírmalos en Productos o activa la opción para incluirlos.`);
  if (e.duplicadas) why.push(`${e.duplicadas} SKU repetidos. Se exporta el último de cada uno.`);
  if (e.tituloLargo) notes.push(`${e.tituloLargo} título(s) pasan de ${TITLE_MAX} caracteres y Merchant Center los puede cortar.`);
  if (e.descLarga) notes.push(`${e.descLarga} descripción(es) pasan de ${MC_DESC_MAX} caracteres.`);
  const out = new Set(f.rows.map(r => r[0].toLowerCase()));
  const med = state.lote.filter(it => it.cat === 'med' && it.v && it.v.receta === 'si' && out.has(String(it.sku || '').trim().toLowerCase())).length;
  if (med) notes.push(`${med} medicamento(s) con receta: Google restringe su publicidad. Se exportan igual; revisa la política antes de cargarlos.`);
  const prev = f.rows.slice(0, 5);
  box.innerHTML = `<p><strong>${f.rows.length} de ${f.total}</strong> productos se exportan.${f.rows.length ? '' : ' No hay productos listos para exportar.'}</p>`
    + (why.length ? `<div class="note note--warn"><p><strong>No se exportan</strong></p><ul>${why.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '')
    + (notes.length ? `<div class="note note--info"><ul>${notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '')
    + (prev.length ? `<details class="plain"><summary>Vista previa (${prev.length} de ${f.rows.length})</summary><div class="tablewrap"><table class="lote-table"><thead><tr>${f.header.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${prev.map(r => `<tr>${r.map((c, i) => `<td data-label="${esc(f.header[i])}">${esc(c.length > 110 ? c.slice(0, 109) + '…' : c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>` : '');
  dl.disabled = cp.disabled = !f.rows.length;
}
const mcName = () => `merchant-center.${state.mc.fmt === 'csv' ? 'csv' : 'txt'}`;
$('#mc-incf').addEventListener('change', e => { state.mc.incF = e.target.checked; saveMc(); renderMc(); });
$('#mc-ia').addEventListener('change', e => { state.mc.incIA = e.target.checked; saveMc(); renderMc(); });
$('#mc-fmt').addEventListener('change', e => { state.mc.fmt = e.target.value === 'csv' ? 'csv' : 'txt'; saveMc(); renderMc(); });
$('#mc-dl').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const f = mcFeed();
  if (!f.rows.length) { notify('No hay productos listos para exportar.', 'warn'); return; }
  await saveFile(mcName(), merchantText(f, state.mc.fmt), state.mc.fmt === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8');
}, 'descargar el archivo de Merchant Center'));
$('#mc-copy').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const f = mcFeed();
  if (!f.rows.length) { notify('No hay productos listos para exportar.', 'warn'); return; }
  await copyText(merchantText(f, state.mc.fmt), 'Copiado. Pégalo en un archivo .txt o .csv.');
}, 'copiar para Merchant Center'));
function showPlatform(p) {
  state.plat = p === 'mc' ? 'mc' : 'magento';
  $$('#exp-plat [data-plat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plat === state.plat)));
  $('#exp-magento').hidden = state.plat !== 'magento'; $('#exp-mc').hidden = state.plat !== 'mc';
  if (state.plat === 'mc') renderMc();
}
$('#exp-plat').addEventListener('click', e => { const b = e.target.closest('[data-plat]'); if (b) showPlatform(b.dataset.plat); });

$('#exp-copy').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const ex = currentBatch();
  if (!ex.rows.length) { notify('No hay productos listos para exportar.', 'warn'); return; }
  await copyText(batchCsv(ex), 'CSV copiado. Pégalo en un archivo .csv.');
}, 'copiar el CSV'));
$('#exp-dl').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const ex = currentBatch();
  if (!ex.rows.length) { notify('No hay productos listos para exportar.', 'warn'); return; }
  const csv = batchCsv(ex);
  try { saveQualitySnapshot('exportacion_csv'); } catch (err) { if (window.console) console.error(err); }
  await saveFile('Carga_SKU_Magento.csv', state.exp.enc === 'utf8' ? csv : encodeCp1252(csv).bytes);
  if (Catalog.markExported(state.catalog, ex.rows.map(r => r[0]), catalogNow())) { saveCatalog(); renderCatalog(); }
}, 'descargar el CSV para Magento'));

document.addEventListener('change', e => { if (e.target && e.target.id === 'bulk-apply-sugg' && state.bulk) state.bulk.applySugg = e.target.checked; });

/* ---------- Conectores externos: Google Sheets y REST ---------- */
function renderConnectorCategories() {
  const el = $('#conn-cat');
  if (!el) return;
  el.innerHTML = Object.entries(CATS).map(([id,c]) => `<option value="${esc(id)}">${esc(c.name)}</option>`).join('');
}
function renderConnectorSource() {
  const source = $('#conn-source'); if (!source) return;
  const google = source.value === 'google-sheets';
  $('#conn-google').hidden = !google;
  $('#conn-rest').hidden = google;
}
function connectorStatus(msg, cls='note--info') {
  const box=$('#conn-status'); if(!box)return;
  box.className=`note ${cls}`; box.textContent=msg; box.hidden=false;
}
function connectorMap() {
  try { const x=JSON.parse($('#conn-map').value||'{}'); if(!x||typeof x!=='object'||Array.isArray(x)) throw new Error(); return x; }
  catch(_) { throw new Error('El mapeo JSON no es válido.'); }
}
function connectorConfig() {
  const source=$('#conn-source').value;
  const fieldMap=connectorMap();
  if(source==='google-sheets') return { sourceId:source, spreadsheetId:$('#conn-sheet-id').value.trim(), range:$('#conn-range').value.trim(), token:$('#conn-google-token').value.trim(), apiKey:$('#conn-google-key').value.trim(), fieldMap };
  let body={}; try { body=JSON.parse($('#conn-rest-body').value||'{}'); } catch(_) { throw new Error('El body JSON no es válido.'); }
  return { sourceId:source, url:$('#conn-rest-url').value.trim(), method:$('#conn-rest-method').value, token:$('#conn-rest-token').value.trim(), body, fieldMap };
}
async function runConnector(importToBatch=false) {
  try {
    const cfg=connectorConfig();
    if(!cfg.fieldMap || !Object.keys(cfg.fieldMap).length) throw new Error('Define al menos un campo en el mapeo JSON.');
    const result=cfg.sourceId==='google-sheets' ? await Connector.readGoogleSheets(cfg) : await Connector.readRest(cfg);
    const records=Connector.prepareRecords(result,cfg);
    connectorStatus(`${records.length} registro(s) leídos correctamente. Fuente: ${cfg.sourceId}.`,'note--ok');
    if(!importToBatch) return records;
    const cat=$('#conn-cat').value;
    let added=0; const fromConnector=[];
    for(const rec of records){
      const d=rec.data||{}; const sku=String(d.SKU??d.sku??rec.sourceRecordId??'').trim();
      const v={}; Object.entries(d).forEach(([k,val])=>{ if(k==='SKU'||k==='sku'||k==='cat'||k==='category'||(Bulk&&Bulk.CONFIRMACIONES||['otc','empaque']).includes(k))return; const fd=CATS[cat]?.fields?.find(f=>f.key===k); if(fd)v[k]=String(val??''); });
      if(!sku && !Object.keys(v).length) continue;
      const ci={id:uid(),createdAt:new Date().toISOString(),cat,sku,v,ai:{},provenance:{},external:{sourceId:rec.sourceId,sourceRecordId:rec.sourceRecordId,fetchedAt:rec.fetchedAt,checksum:rec.checksum}}; state.lote.push(ci); fromConnector.push(ci); added++;
    }
    persist('fichas.lote.v1',state.lote); state.audit.push({action:'integration_import',sku:'',at:new Date().toISOString(),meta:{source:cfg.sourceId,count:added}}); state.audit=trimAudit(state.audit); persist('fichas.audit.v1',state.audit); renderLote();
    learn(fromConnector,{source:'connector'});
    toast(`${added} registro(s) agregados a Productos para revisión.`);
    return records;
  } catch(e) { connectorStatus(UX.friendlyError(e, 'conectar con la fuente').message,'note--bad'); return []; }
}
$('#conn-source')?.addEventListener('change',renderConnectorSource);
$('#conn-test')?.addEventListener('click',()=>runConnector(false));
$('#conn-import')?.addEventListener('click',()=>runConnector(true));

/* ---------- IA (Cohere): completar datos crudos y asistente de uso ---------- */
const getKey = () => { try { return localStorage.getItem(AI.KEY_STORAGE) || ''; } catch (e) { return ''; } };
const setKey = v => { try { if (v) localStorage.setItem(AI.KEY_STORAGE, v); else localStorage.removeItem(AI.KEY_STORAGE); } catch (e) { /* sin almacenamiento */ } };
const aiModel = () => (state.aiModel || '').trim() || AI.DEFAULT_MODEL;

$('#ai-key').value = getKey();
$('#ai-key').addEventListener('input', e => setKey(e.target.value.trim()));
$('#ai-model').value = state.aiModel || AI.DEFAULT_MODEL;
$('#ai-model').addEventListener('input', e => { state.aiModel = e.target.value.trim(); store.set('fichas.aimodel.v1', state.aiModel); });
$('#ai-key-clear').addEventListener('click', () => { setKey(''); $('#ai-key').value = ''; toast('Llave borrada de este navegador'); });

function renderAiSuggest() {
  const box = $('#ai-suggest'), list = state.aiSuggest || [];
  if (!list.length) { box.innerHTML = ''; return; }
  const c = CATS[state.cat];
  box.innerHTML = `<div class="note note--warn"><p><strong>Sugerencias de IA.</strong> No están en el texto. Verifícalas con el empaque antes de aplicarlas.</p></div>
    <ul>${list.map((s, i) => `<li><span><b>${esc(labelOf(c, s.campo))}:</b> ${esc(s.valor)}<span class="ai-why">${esc(s.motivo)}</span></span><button class="btn" data-aiapply="${i}">Aplicar</button></li>`).join('')}</ul>`;
}
async function aiExtractSingle() {
  const raw = $('#raw').value.trim(), st = $('#extract-status'), btn = $('#ai-extract');
  if (!raw) { st.className = 'status bad'; st.textContent = 'Pega primero el SKU o las notas del producto.'; return; }
  const key = getKey();
  if (!key) { st.className = 'status bad'; st.textContent = 'Falta la llave de Cohere. Agrégala en Ajustes (engrane), pestaña IA.'; return; }
  btn.disabled = true; st.className = 'status'; st.textContent = 'Extrayendo con reglas e IA...';
  try {
    const rules = extractRaw(raw, extractOpts($('#raw-cat').value));
    const [res] = await AI.aiExtract({ apiKey: key, model: aiModel(), onCall: () => bumpCalls('extract'), items: [{ i: 0, cat: rules.cat, raw, existing: rules.fields, leftover: rules.leftover }] });
    const catId = rules.cat || res.cat;
    if (!catId) { st.className = 'status bad'; st.textContent = 'No se pudo detectar la categoría. Elígela en la lista y vuelve a intentar.'; return; }
    const fields = { ...rules.fields }, flags = {};
    res.extraidos.forEach(x => { if (!fields[x.campo]) { fields[x.campo] = x.valor; flags[x.campo] = 'extraido'; } });
    state.cat = catId; state.v = fields; state.aiFlags = flags; state.aiSuggest = res.sugeridos;
    renderCats(); renderForm(); renderOutputs(); renderAiSuggest();
    const c = CATS[catId], names = c.fields.filter(f => fields[f.key]).map(f => f.label);
    const pendientes = rules.leftover.filter(t => !res.extraidos.some(x => x.evidencia.toLowerCase().includes(t.toLowerCase())));
    st.textContent = `Categoría: ${c.name}. Campos encontrados: ${names.join(', ') || 'ninguno'}.`
      + (res.extraidos.length ? ` La IA completó ${res.extraidos.length} y la herramienta los verificó en el texto.` : '')
      + (res.sugeridos.length ? ` Hay ${res.sugeridos.length} sugerencias por revisar.` : '')
      + (res.rechazados.length ? ` Se descartaron ${res.rechazados.length} datos que no se pudieron comprobar en el texto.` : '')
      + (pendientes.length ? ` Sin asignar: ${pendientes.join(' ')}.` : '') + ' Revisa antes de usar.';
  } catch (e) {
    st.className = 'status bad'; st.textContent = UX.friendlyError(e, 'completar con IA').message + ' Puedes usar «Extraer campos» o capturar los datos a mano.';
  } finally { btn.disabled = false; }
}
$('#ai-extract').addEventListener('click', aiExtractSingle);

/* Carga masiva: completar filas con IA en bloques */
function bulkAiCandidates() {
  const b = state.bulk;
  if (!b) return [];
  const keep = keepSet();
  return b.rows.filter(r => {
    if (!r.raw || r.aiDone) return false;
    if (r.error) return true;
    return !!r.note || evalItem(r, keep).res.title.missing.length > 0;
  });
}
async function bulkAi() {
  const b = state.bulk;
  if (!b || b.running) return;
  const key = getKey();
  if (!key) { toast('Falta la llave de Cohere. Agrégala en Ajustes (engrane), pestaña IA.'); return; }
  const cand = bulkAiCandidates();
  if (!cand.length) return;
  const ctl = new AbortController(), st = $('#bulk-status'), def = $('#bulk-def').value;
  b.ctl = ctl; b.running = true;
  let done = 0, failed = '';
  for (let i = 0; i < cand.length; i += AI.BATCH) {
    if (ctl.signal.aborted) break;
    const chunk = cand.slice(i, i + AI.BATCH);
    b.progress = `Completando filas ${i + 1} a ${i + chunk.length} de ${cand.length}...`;
    renderBulk();
    const items = chunk.map((r, k) => ({ i: k, cat: r.cat || def || null, raw: r.raw, existing: r.v || {}, leftover: r.note ? r.note.split(' ') : [] }));
    try {
      const res = await AI.aiExtract({ apiKey: key, model: aiModel(), items, signal: ctl.signal, onCall: () => bumpCalls('extract') });
      res.forEach((x, k) => {
        const r = chunk[k];
        r.aiDone = true;
        const catId = r.cat || x.cat;
        if (!catId) return;
        r.cat = catId; r.v = { ...(r.v || {}) }; r.ai = { ...(r.ai || {}) };
        x.extraidos.forEach(e => { if (!r.v[e.campo]) { r.v[e.campo] = e.valor; r.ai[e.campo] = 'extraido'; } });
        r.sugg = x.sugeridos;
        if (Object.keys(r.v).length) { r.error = ''; done++; }
      });
    } catch (e) {
      if (e.code === 'cancelled') break;
      failed = UX.friendlyError(e, 'completar con IA').message; break;
    }
  }
  b.running = false; b.ctl = null; b.progress = '';
  st.className = failed ? 'status bad' : 'status';
  st.textContent = `IA: ${done} filas completadas. Las filas que no se pudieron procesar quedan como estaban.` + (failed ? ' ' + failed : '') + ' Revisa antes de agregar.';
  renderBulk();
}


/* ---------- Fotos del empaque ---------- */
function fileToDataUrl(file, max = 1600, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const { w, h } = AI.fitSize(img.naturalWidth, img.naturalHeight, max);
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve({ name: file.name, dataUrl: cv.toDataURL('image/jpeg', quality), w, h });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(`No se pudo leer la imagen «${file.name}». Usa JPG, PNG o WebP.`)); };
    img.src = url;
  });
}
function renderPhotos() {
  $('#photo-thumbs').innerHTML = state.photos.map((p, i) => `<div class="thumb"><img src="${p.dataUrl}" alt="Foto ${i + 1} del empaque"><button class="btn btn--quiet" data-photodel="${i}" aria-label="Quitar la foto ${i + 1}">✕</button></div>`).join('');
  $('#ai-photo').disabled = !state.photos.length;
}
function resetPhotos() { state.photos = []; state.imgResult = null; renderPhotos(); renderImgReview(); }
async function addPhotos(files) {
  const room = AI.MAX_IMAGES - state.photos.length;
  if (room <= 0) { toast(`Máximo ${AI.MAX_IMAGES} fotos por producto.`); return; }
  for (const f of [...files].slice(0, room)) {
    try { state.photos.push(await fileToDataUrl(f)); } catch (e) { notify(UX.friendlyError(e, 'cargar la foto').message, 'error'); }
  }
  renderPhotos();
}
$('#photo-in').addEventListener('change', async e => { await addPhotos(e.target.files || []); e.target.value = ''; });

/* ---------- Logotipo de la herramienta (Ajustes > Apariencia) ---------- */
function logoFileToDataUrl(file, maxUpload = 1000, maxStore = 240) {
  return new Promise((resolve, reject) => {
    if (!/^image\/(png|jpeg)$/.test(file.type)) { reject(new Error('El logotipo debe ser una imagen PNG o JPG.')); return; }
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const w0 = img.naturalWidth, h0 = img.naturalHeight;
      if (w0 > maxUpload || h0 > maxUpload) { URL.revokeObjectURL(url); reject(new Error(`La imagen mide ${w0}×${h0}px. El tamaño máximo es ${maxUpload}×${maxUpload}px.`)); return; }
      const { w, h } = AI.fitSize(w0, h0, maxStore);
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve({ dataUrl: cv.toDataURL('image/png'), w, h });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la imagen. Usa JPG o PNG.')); };
    img.src = url;
  });
}
function renderBrandLogo() {
  const mark = $('#brand-mark'), def = $('#brand-mark-default'), img = $('#brand-logo'), prev = $('#logo-preview');
  const has = !!(state.logo && state.logo.dataUrl);
  if (img) { img.src = has ? state.logo.dataUrl : ''; img.hidden = !has; }
  if (def) def.hidden = has;
  if (mark) mark.classList.toggle('brand-mark--custom', has);
  if (prev) prev.innerHTML = has ? `<img src="${state.logo.dataUrl}" alt="Logotipo actual">` : '<span class="hint">Sin logo</span>';
}
$('#logo-in').addEventListener('change', async e => {
  const file = (e.target.files || [])[0]; e.target.value = '';
  if (!file) return;
  const st = $('#logo-status');
  try {
    const r = await logoFileToDataUrl(file);
    state.logo = { dataUrl: r.dataUrl, w: r.w, h: r.h };
    store.set('fichas.logo.v1', state.logo);
    renderBrandLogo();
    if (st) { st.className = 'status'; st.textContent = 'Logotipo actualizado.'; }
    toast('Logotipo actualizado.');
  } catch (err) {
    const msg = UX.friendlyError(err, 'subir el logotipo').message;
    if (st) { st.className = 'status bad'; st.textContent = msg; }
    notify(msg, 'error');
  }
});
$('#logo-clear').addEventListener('click', () => {
  state.logo = null; store.set('fichas.logo.v1', null); renderBrandLogo();
  const st = $('#logo-status'); if (st) { st.className = 'status'; st.textContent = 'Logotipo quitado.'; }
  toast('Logotipo quitado.');
});

const VERBATIM_KEYS = ['inci', 'modo', 'precauciones', 'ingredientes', 'alergenos', 'advertencias', 'atributos', 'nutrimental', 'beneficios', 'registro', 'declarada'];
function renderImgReview() {
  const box = $('#img-review'), r = state.imgResult;
  if (!r) { box.innerHTML = ''; return; }
  if (!r.campos.length) { box.innerHTML = '<div class="note note--info"><p>La IA no encontró datos legibles en las fotos. Prueba con una foto más nítida y de frente.</p></div>'; return; }
  const c = CATS[r.cat];
  box.innerHTML = `<div class="note note--warn"><p><strong>Datos leídos de la foto.</strong> Compáralos con la imagen y corrige lo necesario. Al aplicarlos quedan como «IA sin confirmar» y no se exportan a Magento hasta confirmarlos en Productos.</p></div>
    <div class="review">${r.campos.map((x, i) => `<div class="review-row">
      <label class="check"><input type="checkbox" data-imgon="${i}" ${x.existente ? '' : 'checked'}><span><b>${esc(labelOf(c, x.campo))}</b>${x.numeros ? ' <span class="ai-badge ai-badge--sug">Revisa los números</span>' : ''}${x.existente ? `<span class="ai-why">Ya tiene un dato: ${esc(x.existente)}</span>` : ''}</span></label>
      ${VERBATIM_KEYS.includes(x.campo) ? `<textarea data-imgval="${i}" rows="${x.campo === 'nutrimental' ? 8 : 3}">${esc(x.valor)}</textarea>` : `<input type="text" data-imgval="${i}" value="${esc(x.valor)}" autocomplete="off">`}
      <span class="ai-why" style="white-space:pre-line">Leído en la foto: ${esc(x.leido)}</span></div>`).join('')}</div>
    <div class="actions"><button class="btn btn--primary" data-imgapply="1">Aplicar los seleccionados</button><button class="btn btn--quiet" data-imgcancel="1">Descartar</button></div>`;
}
function applyImgReview() {
  const r = state.imgResult;
  if (!r) return;
  const on = [...document.querySelectorAll('#img-review [data-imgon]')], vals = [...document.querySelectorAll('#img-review [data-imgval]')];
  let n = 0;
  state.cat = r.cat;
  on.forEach((el, i) => {
    const x = r.campos[i], v = String((vals[i] && vals[i].value) || '').trim();
    if (!el.checked || !x || !v) return;
    state.v[x.campo] = v; state.aiFlags[x.campo] = 'imagen'; n++;
  });
  state.imgResult = null;
  renderCats(); renderForm(); renderOutputs(); renderImgReview();
  toast(n ? `${n} datos aplicados. Quedan marcados como IA sin confirmar.` : 'No se aplicó ningún dato.');
}
async function aiPhoto() {
  const st = $('#extract-status'), btn = $('#ai-photo'), key = getKey();
  if (!state.photos.length) { st.className = 'status bad'; st.textContent = 'Agrega primero una foto del empaque.'; return; }
  if (!key) { st.className = 'status bad'; st.textContent = 'Falta la llave de Cohere. Agrégala en Ajustes (engrane), pestaña IA.'; return; }
  btn.disabled = true; st.className = 'status'; st.textContent = 'Leyendo las fotos...';
  try {
    const forced = $('#raw-cat').value, cat = forced || (hasAny(CATS[state.cat]) ? state.cat : null);
    const res = await AI.visionExtract({
      apiKey: key, model: (state.aiVisionModel || '').trim() || AI.DEFAULT_VISION_MODEL, cat, text: $('#raw').value,
      images: state.photos.map(p => p.dataUrl), existing: cat === state.cat ? state.v : {}, onCall: () => bumpCalls('vision')
    });
    if (!res.cat) { st.className = 'status bad'; st.textContent = 'No se pudo detectar la categoría. Elígela en la lista y vuelve a intentar.'; return; }
    state.imgResult = res; renderImgReview();
    st.textContent = `Categoría: ${CATS[res.cat].name}. La IA leyó ${res.campos.length} datos${res.rechazados.length ? ` y se descartaron ${res.rechazados.length} que no coincidían con lo leído` : ''}. Revísalos con la foto antes de aplicarlos.`;
  } catch (e) {
    st.className = 'status bad'; st.textContent = UX.friendlyError(e, 'leer las fotos').message;
  } finally { btn.disabled = !state.photos.length; }
}
$('#ai-photo').addEventListener('click', aiPhoto);
$('#ai-model-vision').value = state.aiVisionModel || AI.DEFAULT_VISION_MODEL;
$('#ai-model-vision').addEventListener('input', e => { state.aiVisionModel = e.target.value.trim(); store.set('fichas.aivisionmodel.v1', state.aiVisionModel); });

/* Contador de llamadas a Cohere (solo de este navegador) */
const CALLS_KEY = 'fichas.aicalls.v1';
function callsState() {
  const month = new Date().toISOString().slice(0, 7), c = store.get(CALLS_KEY, null);
  return (c && c.month === month) ? c : { month, extract: 0, vision: 0, asst: 0, local: 0 };
}
function renderCalls() {
  const c = callsState(), used = (c.extract || 0) + (c.vision || 0) + (c.asst || 0) + (c.comp || 0), lim = Number(state.aiLimit) || 0, pct = lim ? Math.round(used * 100 / lim) : 0;
  const el = $('#ai-calls');
  el.className = 'note ' + (lim && pct >= 80 ? 'note--warn' : 'note--info');
  el.innerHTML = `<p><strong>${used}</strong> llamadas a Cohere este mes desde este navegador (extracción ${c.extract || 0}, fotos ${c.vision || 0}, asistente ${c.asst || 0}).${lim ? ` Llevas <strong>${pct}%</strong> de tu límite de ${lim}.` : ''}</p><p>${c.local || 0} respuestas se resolvieron sin IA.</p>`;
  $('#asst-count').textContent = `IA este mes: ${used}${lim ? ' de ' + lim : ''}`;
}
function bumpCalls(kind) {
  const c = callsState(), before = (c.extract || 0) + (c.vision || 0) + (c.asst || 0) + (c.comp || 0), lim = Number(state.aiLimit) || 0;
  c[kind] = (c[kind] || 0) + 1;
  store.set(CALLS_KEY, c);
  const after = (c.extract || 0) + (c.vision || 0) + (c.asst || 0) + (c.comp || 0);
  if (lim && before < lim * 0.8 && after >= lim * 0.8) toast('Llevas más del 80% de tu límite mensual de llamadas a Cohere.');
  renderCalls();
}
$('#ai-model-asst').value = state.aiAsstModel || AI.DEFAULT_ASSISTANT_MODEL;
$('#ai-model-asst').addEventListener('input', e => { state.aiAsstModel = e.target.value.trim(); store.set('fichas.aiasstmodel.v1', state.aiAsstModel); });
$('#ai-limit').value = state.aiLimit;
$('#ai-limit').addEventListener('input', e => { state.aiLimit = Math.max(0, parseInt(e.target.value, 10) || 0); store.set('fichas.ailimit.v1', state.aiLimit); renderCalls(); });
$('#ai-calls-reset').addEventListener('click', () => { store.set(CALLS_KEY, { month: new Date().toISOString().slice(0, 7), extract: 0, vision: 0, asst: 0, local: 0 }); renderCalls(); toast('Conteo reiniciado'); });

/* Asistente de uso */
const ASST_CHIPS = ['¿Por qué se bloquea Magento?', '¿Qué falta para exportar?', 'Explícame los avisos', '¿Cómo cargo muchos productos?'];
const asst = { pending: false };
function renderAsst() {
  const box = $('#asst-msgs');
  box.innerHTML = state.asst.length
    ? state.asst.map((m, mi) => {
      const cls = m.role === 'user' ? 'user' : m.role === 'error' ? 'err' : 'bot';
      const acts = (m.actions && m.actions.length) ? `<div class="msg-actions">${m.actions.map((a, ai) => `<button class="btn" data-asstact="${mi}:${ai}">${esc(a.label)}</button>`).join('')}</div>` : '';
      return `<div class="msg msg--${cls}">${m.via === 'local' ? '<span class="msg-via">Respuesta de la herramienta, sin IA</span>' : ''}${esc(m.content)}${acts}</div>`;
    }).join('')
    : `<div class="msg msg--bot">Hola. Puedo explicarte cómo usar la herramienta y qué significa cada aviso. Lo que depende de tu pantalla lo respondo directo, sin usar la IA. ¿Qué necesitas?</div>`;
  box.scrollTop = box.scrollHeight;
  $('#asst-chips').innerHTML = state.asst.length ? '' : ASST_CHIPS.map(q => `<button class="btn" data-asstq="${esc(q)}">${esc(q)}</button>`).join('');
}
function assistSnapshot() {
  const c = CATS[state.cat], r = state.out, has = hasAny(c) && !!r;
  const lt = has ? lint(c, state.v) : { claim: [], vacio: [], amber: [], med: [], check: [] };
  const v = r ? r.vm.v : {}, mgKeys = [], tmk = [];
  if (has && r.mg.blocked) { if (c.id === 'med' && !v.receta) mgKeys.push('receta'); (c.vital || []).forEach(k => { if (!v[k]) mgKeys.push(k); }); }
  if (has) {
    r.title.segs.forEach(s => s.parts.forEach(p => { if (p.req && !p.value) tmk.push(p.key); }));
    c.title.forEach(s => { if (s.anyOf && !s.anyOf.some(k => state.v[k])) tmk.push(s.anyOf[0]); });
  }
  let exp = null;
  if (state.lote.length) { const ex = currentBatch(); exp = { rows: ex.rows.length, total: ex.total, excluded: ex.excluded }; }
  return {
    cat: { id: c.id, name: c.name }, hasData: has, fields: c.fields.map(f => ({ key: f.key, label: f.label })),
    titleMissing: has ? r.title.missing : [], titleMissingKeys: tmk, mgBlocked: has ? r.mg.blocked : null, mgBlockedKeys: mgKeys,
    lint: lt, dup: has ? dupBrand(r) : false, metaConfirmed: r ? r.meta.confirmed : false, keyPresent: !!getKey(),
    calls: callsState(), limit: Number(state.aiLimit) || 0,
    lote: { n: state.lote.length, exp, aiUnconfirmed: state.lote.filter(it => unconfirmed(it.ai)).length }
  };
}
function assistantContext() {
  const s = assistSnapshot(), L = [];
  L.push(`Categoría actual: ${s.cat.name}`);
  L.push(`Campos de la categoría (clave = etiqueta): ${s.fields.map(f => `${f.key} = ${f.label}`).join('; ')}`);
  if (s.hasData) {
    if (s.titleMissing.length) L.push(`Datos que faltan para el título: ${s.titleMissing.join(', ')}`);
    L.push(s.mgBlocked ? `Magento bloqueado: ${s.mgBlocked.join(' ')}` : 'Magento: descripción lista');
    const n = langCount(s.lint);
    if (n) L.push(`Avisos de lenguaje: ${n}`);
    if (s.lint.check.length) L.push(`Avisos de datos: ${s.lint.check.join(' ')}`);
    L.push(`Estructura de meta de esta categoría confirmada: ${s.metaConfirmed ? 'sí' : 'no'}`);
  }
  L.push(`Productos en Productos: ${s.lote.n}`);
  if (s.lote.exp) { const e = s.lote.exp.excluded; L.push(`Exportables ahora: ${s.lote.exp.rows} de ${s.lote.exp.total}. Excluidos: sin SKU ${e.sinSku}, descripción bloqueada ${e.bloqueadas}, datos faltantes ${e.faltantes}, avisos de lenguaje ${e.lenguaje}, IA sin confirmar ${e.ia}`); }
  if (state.bulk) L.push(`Carga masiva abierta con ${state.bulk.rows.length} filas`);
  return L.join('\n');
}
let captVisible = true; // El asistente de uso solo se ofrece en la sección manual de captura (Producto), no en el resto de la app.
function openAsst() { $('#asst').hidden = false; $('#asst-open').hidden = true; renderAsst(); }
function closeAsst() { $('#asst').hidden = true; $('#asst-open').hidden = !captVisible; }
function runAction(id) {
  const [kind, arg] = String(id).split(':');
  const scrollTo = elId => { const el = document.getElementById(elId); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
  if (kind === 'ajustes') { openSettings(arg); return; }
  if (kind === 'abrir' && arg === 'reglas') { closeAsst(); openRules(); return; }
  closeAsst();
  if (kind === 'ir') scrollTo(arg);
  else if (kind === 'filtro') { state.loteFilter = arg; state.loteShown = 50; state.lotePage = 0; renderLote(); scrollTo('lote'); }
  else if (kind === 'pestana') { setTab(arg); scrollTo('h-out'); }
  else if (kind === 'campo') { const el = document.getElementById('f-' + arg); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus(); } }
}
function askWhy(kind) {
  const snap = assistSnapshot(), w = Assist.why(kind, snap);
  if (!w) return;
  state.asst.push({ role: 'user', content: w.question });
  state.asst.push({ role: 'assistant', content: w.text, actions: Assist.parseActions(w.actions, snap.cat.id), via: 'local' });
  bumpCalls('local');
  openAsst();
}
async function callAssistant(args) {
  const model = (state.aiAsstModel || '').trim() || AI.DEFAULT_ASSISTANT_MODEL;
  try {
    return await AI.assistantAnswer({ ...args, model, onCall: () => bumpCalls('asst') });
  } catch (e) {
    const noModel = e.status === 404 || (e.status === 400 && /model/i.test(e.message));
    if (noModel && model !== aiModel()) {
      toast('El modelo del asistente no está disponible. Se usó el modelo principal.');
      return AI.assistantAnswer({ ...args, model: aiModel(), onCall: () => bumpCalls('asst') });
    }
    throw e;
  }
}
async function asstSend(question) {
  const q = String(question || '').trim();
  if (!q || asst.pending) return;
  const snap = assistSnapshot();
  const history = state.asst.filter(m => m.role === 'user' || m.role === 'assistant').map(m => ({ role: m.role, content: m.content }));
  state.asst.push({ role: 'user', content: q });
  $('#asst-in').value = '';
  const local = Assist.localAnswer(q, snap);
  if (local) {
    state.asst.push({ role: 'assistant', content: local.text, actions: Assist.parseActions(local.actions, snap.cat.id), via: 'local' });
    bumpCalls('local'); renderAsst(); return;
  }
  if (!getKey()) {
    state.asst.push({ role: 'error', content: 'Esta pregunta necesita la IA y falta la llave de Cohere. Agrégala en Ajustes (engrane), pestaña IA.', actions: Assist.parseActions(['ajustes:ia'], snap.cat.id) });
    renderAsst(); return;
  }
  asst.pending = true; $('#asst-send').disabled = true;
  state.asst.push({ role: 'assistant', content: 'Pensando...' }); renderAsst();
  try {
    const out = await callAssistant({ apiKey: getKey(), history, question: q, context: assistantContext() });
    state.asst[state.asst.length - 1] = { role: 'assistant', content: out.respuesta, actions: Assist.parseActions(out.acciones, snap.cat.id, 3), via: 'ia' };
  } catch (e) {
    state.asst[state.asst.length - 1] = { role: 'error', content: UX.friendlyError(e, 'obtener la respuesta').message };
  } finally { asst.pending = false; $('#asst-send').disabled = false; renderAsst(); }
}
$('#asst-open').addEventListener('click', openAsst);
$('#asst-close').addEventListener('click', closeAsst);
$('#asst-send').addEventListener('click', () => asstSend($('#asst-in').value));
$('#asst-in').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); asstSend($('#asst-in').value); } });
$('#asst-chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.asstq) asstSend(b.dataset.asstq); });
$('#asst-msgs').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || !b.dataset.asstact) return;
  const [mi, ai] = b.dataset.asstact.split(':').map(Number), a = state.asst[mi] && state.asst[mi].actions && state.asst[mi].actions[ai];
  if (a) runAction(a.id);
});

/* Documento de reglas */
let lastDoc = null, docReturn = null;
function openRules() {
  docReturn = document.activeElement;
  lastDoc = Rules.buildRulesDoc({ now: new Date(), metaCfg: state.meta, keep: keepSet() });
  $('#doc-frame').srcdoc = lastDoc.html;
  $('#doc-meta').textContent = `Versión ${lastDoc.version} · Huella ${lastDoc.hash} · ${lastDoc.generated}`;
  $('#doc-scrim').hidden = false; $('#doc').hidden = false;
  $('#doc-close').focus();
}
function closeRules() {
  $('#doc-scrim').hidden = true; $('#doc').hidden = true;
  if (docReturn && docReturn.focus) docReturn.focus();
}
$('#rules-open').addEventListener('click', openRules);
$('#doc-close').addEventListener('click', closeRules);
$('#doc-scrim').addEventListener('click', closeRules);
$('#doc-dl').addEventListener('click', () => {
  if (!lastDoc) return;
  saveFile(`Reglas-fichas-catalogo-${new Date().toISOString().slice(0, 10)}.html`, lastDoc.html, 'text/html;charset=utf-8');
});
$('#doc-print').addEventListener('click', () => { const w = $('#doc-frame').contentWindow; if (w) { w.focus(); w.print(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#doc').hidden) closeRules(); });

/* Ajustes (engrane) */
let settingsReturn = null;
function showSettingsTab(name) {
  $$('#settings [data-settab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.settab === name)));
  $$('#settings [data-setpanel]').forEach(p => { p.hidden = p.dataset.setpanel !== name; });
  if (name === 'respaldo' && typeof renderBackup === 'function') renderBackup();
  if (name === 'nube' && typeof cloudRender === 'function') cloudRender();
}
function openSettings(tab) {
  settingsReturn = document.activeElement;
  $('#set-scrim').hidden = false; $('#settings').hidden = false;
  showSettingsTab(tab || 'formato');
  $('#set-close').focus();
}
function closeSettings() {
  $('#set-scrim').hidden = true; $('#settings').hidden = true;
  if (settingsReturn && settingsReturn.focus) settingsReturn.focus();
}
$('#set-open').addEventListener('click', () => openSettings());
$('#set-close').addEventListener('click', closeSettings);
$('#set-scrim').addEventListener('click', closeSettings);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#settings').hidden) closeSettings(); });


/* ---------- Fase 10: eventos de navegación, aprobación y accesibilidad ---------- */
function fixFromLote(id, idx) {
  const x = state._lastAssess && state._lastAssess.all.find(y => y.it.id === id);
  const rec = x && x.e.s360 && x.e.s360.recommendations[idx];
  startEdit(id, () => { const t = rec ? UX.targetFor(rec, uxCtx()) : null; if (t) goTo(t); });
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('button');
  if (!t) return;
  if (t.dataset.goto !== undefined) goTo(state.gotos[+t.dataset.goto]);
  if (t.dataset.evalgo) goTo({ kind: 'axis', axis: t.dataset.evalgo });
  if (t.dataset.approve) setApproval(t.dataset.approve, true);
  if (t.dataset.revoke) setApproval(t.dataset.revoke, false);
  if (t.dataset.toggle) {
    const id = t.dataset.toggle;
    if (drawerMode()) state.loteDrawer = state.loteDrawer === id ? '' : id;
    else if (state.loteOpen.has(id)) state.loteOpen.delete(id); else state.loteOpen.add(id);
    renderLote();
    const b = document.querySelector(`#lote-body [data-toggle="${id}"]`); if (b) b.focus();
  }
  if (t.dataset.fix !== undefined) fixFromLote(t.dataset.fix, +t.dataset.fixrec);
  if (t.dataset.navGo) { navTo(t.dataset.navGo); const f = $('#f-marca'); if (f) f.focus(); }
});
document.addEventListener('toggle', e => {
  const d = e.target; if (!d || !d.dataset) return;
  if (d.dataset.fopen) state.fOpen[d.dataset.fopen] = d.open;
  if (d.dataset.histopen) state.histOpen = d.open;
}, true);
$('#mainnav').addEventListener('click', e => { const b = e.target.closest('[data-nav]'); if (b) navTo(b.dataset.nav); });
$('.railutil').addEventListener('click', e => { const b = e.target.closest('[data-nav]'); if (b) navTo(b.dataset.nav); });
/* Teclado en las pestañas del resultado: flechas, Inicio y Fin. */
$('.output .tabs').addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
  const tabs = $$('.output .tab'); let i = tabs.findIndex(b => b.getAttribute('aria-selected') === 'true'); if (i < 0) i = 0;
  if (e.key === 'ArrowRight') i = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') i = (i - 1 + tabs.length) % tabs.length; else if (e.key === 'Home') i = 0; else i = tabs.length - 1;
  e.preventDefault(); setTab(tabs[i].dataset.tab); tabs[i].focus();
});
/* La sección actual se marca en la navegación al desplazarse (solo si el navegador lo soporta). */
if (typeof IntersectionObserver !== 'undefined') {
  try {
    const ratios = {};   // visibilidad acumulada de cada sección: gana la más visible, no la última que cambió
    const spy = new IntersectionObserver(entries => {
      entries.forEach(x => { ratios[x.target.dataset.spy] = x.isIntersecting ? x.intersectionRatio : 0; });
      const top = Object.entries(ratios).sort((a, b) => b[1] - a[1])[0];
      if (top && top[1] > 0) {
        let name = top[0] === 'contenido' && state.tab === 'eval' ? 'validacion' : top[0];
        /* El indicador de "sección actual" nunca debe señalar un destino deshabilitado (sin producto o sin lote). */
        const b = document.querySelector(`#mainnav [data-nav="${name}"]`);
        if (b && b.disabled) name = 'captura';
        setNav(name);
      }
      captVisible = (ratios.captura || 0) > 0;
      if ($('#asst').hidden) $('#asst-open').hidden = !captVisible;
    }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
    [['#h-prod', 'captura'], ['#h-out', 'contenido'], ['#lote', 'lote'], ['#exportar', 'exportacion'], ['#catalogo', 'catalogo'], ['#conocimiento', 'conocimiento'], ['#respaldo', 'respaldo'], ['#categorias', 'categorias']].forEach(([sel, name]) => { const el = document.querySelector(sel); const host = el && (el.closest('section') || el); if (host) { host.dataset.spy = name; spy.observe(host); } });
  } catch (_) { /* sin scroll-spy */ }
}
/* Ningún error se queda en silencio: se registra en consola y el usuario recibe un mensaje comprensible. */
window.addEventListener('error', e => { if (window.console) console.error(e.error || e.message); notify('Algo salió mal. Intenta nuevamente; lo que ya guardaste no se perdió.', 'error'); });
window.addEventListener('unhandledrejection', e => { if (window.console) console.error(e.reason); notify(UX.friendlyError(e.reason).message, 'error'); });

/* ================= Fase 11: conocimiento y aprendizaje del catálogo =================
 * Flujo único: módulo → Knowledge (knowledge.js) → KnowledgeDB (knowledge-db.js) → IndexedDB `fichasProductoKnowledge`.
 * Convive con la persistencia existente (localStorage y el espejo `fichas-state`); no la reemplaza. La auditoría es la misma (state.audit). */
const Knowledge = (window.FichasKnowledge && window.FichasKnowledgeDB) ? window.FichasKnowledge.create({ onAudit: knowledgeAudit }) : null;
const kIssues = new Map();            // id (o '__form') → advertencias de conocimiento que alimentan a Quality/Health (no cambian su score)
const kLoteSig = new Map();
const kWhyCache = new Map();
Object.assign(state, { kRev: 0, kA: null, kASig: '', kIssSig: '', kOpen: new Set(), ksugs: [], kDismissed: new Set((() => { const l = store.get('fichas.k.dismissed.v1', []); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; })()), kReady: false, kFilter: { text: '', type: '', status: '' } });
let kTimer = null, kLoteTimer = null, kRenderSeq = 0;
const fieldLabel = key => { const f = CATS[state.cat].fields.find(x => x.key === key); return f ? f.label : key; };

/* La auditoría guarda siempre los eventos de aprobación (si no, tantos eventos de conocimiento podrían desplazarlos). */
function trimAudit(list) {
  const keep = [], lastApproval = new Map();
  list.forEach((e, i) => { if (e && (e.action === 'producto_aprobado' || e.action === 'aprobacion_retirada') && e.details && e.details.itemId) lastApproval.set(e.details.itemId, i); });
  const idx = new Set(lastApproval.values());
  list.forEach((e, i) => { if (idx.has(i)) keep.push(i); });
  const rest = list.map((e, i) => i).filter(i => !idx.has(i)).slice(-500);
  return [...new Set([...keep, ...rest])].sort((a, b) => a - b).map(i => list[i]);
}
function knowledgeAudit(action, details) {
  state.audit.push(Anomalies.event(action, null, details || {}));
  state.audit = trimAudit(state.audit);
  persist('fichas.audit.v1', state.audit);
}

/* ---- Estado de la base ---- */
function renderKnowledgeStatus(st) {
  const box = $('#k-status'); if (!box) return;
  const d = st && st.db;
  if (!d) { box.className = 'note note--info'; box.textContent = 'Iniciando el conocimiento…'; return; }
  if (d.degraded) { box.className = 'note note--warn'; box.textContent = `No se pudo abrir IndexedDB (${UX.safeText(d.error, 'motivo desconocido')}). El conocimiento solo vivirá en esta sesión; descarga un respaldo para no perderlo.`; }
  else if (d.persistent) { box.className = 'note note--ok'; box.textContent = `Conocimiento guardado en este navegador (IndexedDB, versión ${d.version}).`; }
  else { box.className = 'note note--warn'; box.textContent = 'Este navegador no ofrece IndexedDB: el conocimiento solo vivirá en esta sesión.'; }
}

/* ---- Cuadro de texto accesible (reemplaza prompt()) ---- */
function promptDialog(o) {
  return new Promise(resolve => {
    const prev = document.activeElement; const id = 'pdlg-' + Math.random().toString(36).slice(2, 7);
    const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'prompt-dlg';
    scrim.innerHTML = `<div class="cdlg" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><h3 id="${id}-t">${esc(o.title)}</h3><p>${esc(o.message || '')}</p><label class="sr-only" for="${id}-i">${esc(o.title)}</label><input type="text" id="${id}-i" value="${esc(o.value || '')}" autocomplete="off"><div class="actions"><button type="button" class="btn" data-pd="no">Cancelar</button><button type="button" class="btn btn--primary" data-pd="yes">${esc(o.confirmLabel || 'Guardar')}</button></div></div>`;
    document.body.appendChild(scrim);
    const input = scrim.querySelector('input');
    const done = v => { document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } resolve(v); };
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); done(null); } else if (e.key === 'Enter' && document.activeElement === input) { e.preventDefault(); done(input.value); } }
    document.addEventListener('keydown', onKey, true);
    scrim.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pd]'); if (b) done(b.dataset.pd === 'yes' ? input.value : null); else if (e.target === scrim) done(null); });
    input.focus(); input.select();
  });
}

/* ---- Aprender ---- */
async function learn(items, o) {
  if (!Knowledge) return { ok: false, error: 'El motor de conocimiento no está disponible.' };
  try {
    await Knowledge.init();
    const r = await Knowledge.observeMany(items, o);
    state.kRev++;
    afterLearning();
    return r;
  } catch (e) { if (window.console) console.error(e); return { ok: false, error: UX.friendlyError(e, 'aprender del producto').message }; }
}
function afterLearning() {
  if (!$('#conocimiento').hidden && state.kPanelOpen) renderKnowledge();
  scheduleKnowledgeAssess(); scheduleLoteKnowledge();
}
/* Guardar un producto: correcciones seguras → evidencia → correcciones manuales (con pregunta si procede). */
async function learnFromSave(item, prev, fixes) {
  if (!Knowledge) return;
  try {
    await Knowledge.init();
    if (fixes.length) await Knowledge.commitCorrections(fixes, item);
    await Knowledge.observe(item, { replace: !!prev, source: 'manual' });
    if (prev) await manualCorrectionsFrom(prev, item, fixes);
    state.kRev++; afterLearning();
  } catch (e) { if (window.console) console.error(e); }
}
async function manualCorrectionsFrom(prev, item, fixes) {
  const asks = [];
  for (const field of Object.keys(window.FichasKnowledge.FIELD_TYPE)) {
    const a = String((prev.v || {})[field] || '').trim(), b = String((item.v || {})[field] || '').trim();
    if (!a || !b || a === b || fixes.some(f => f.field === field)) continue;
    const r = await Knowledge.recordManualCorrection({ field, original: a, corrected: b, item });
    if (r.ok && r.askSimilar) asks.push({ ruleId: r.ruleId, a, b, field });
  }
  for (const ask of asks.slice(0, 3)) {
    const yes = await confirmDialog({ title: '¿Usar esta corrección en productos similares?', message: `Cambiaste «${ask.a}» por «${ask.b}» en «${fieldLabel(ask.field)}». Si aceptas, la aplicación lo recordará y lo sugerirá la próxima vez. Tú decides: no se corrige nada sola.`, confirmLabel: 'Sí, recordarlo', cancelLabel: 'No' });
    await Knowledge.resolveRule(ask.ruleId, yes);
  }
}
async function bootstrapKnowledge() {
  const done = await Knowledge.db.meta.get('bootstrapped');
  if (!done && state.lote.length) { await Knowledge.observeMany(state.lote, { source: 'lote' }); state.kRev++; }
  if (!done) await Knowledge.db.meta.set('bootstrapped', new Date().toISOString());
}

/* ---- Consultar antes de normalizar: evaluación asíncrona del producto en edición ---- */
function scheduleKnowledgeAssess() { if (!Knowledge || !state.kReady) return; clearTimeout(kTimer); kTimer = setTimeout(runKnowledgeAssess, 300); }
async function runKnowledgeAssess() {
  try {
    if (!hasAny(CATS[state.cat])) { state.kA = null; state.kASig = ''; if (kIssues.delete('__form')) { state.kIssSig = ''; state.kRev++; renderOutputs(); } else renderFieldMeta(); return; }
    const item = formItem(), sig = UX.itemSig(item);
    const a = await Knowledge.assess(item);
    if (sig !== UX.itemSig(formItem())) return;                  // el usuario siguió escribiendo
    state.kA = a; state.kASig = sig;
    const issues = Knowledge.qualityIssues(a, fieldLabel), isg = JSON.stringify(issues);
    if (isg !== state.kIssSig) { state.kIssSig = isg; kIssues.set('__form', issues); state.kRev++; renderOutputs(); } else renderFieldMeta();
    Knowledge.logSuggestions(item, a.suggestions.filter(s => s.level >= 2));
  } catch (e) { if (window.console) console.error(e); }
}
/* Lote: se evalúa en segundo plano y por tandas; solo se repinta si cambió algo. */
function scheduleLoteKnowledge() { if (!Knowledge || !state.kReady) return; clearTimeout(kLoteTimer); kLoteTimer = setTimeout(runLoteKnowledge, 500); }
async function runLoteKnowledge() {
  try {
    const snapshot = state.lote.slice(0, 300); let changed = false, n = 0;
    for (const it of snapshot) {
      if (!it.id) continue;
      const sig = UX.itemSig(it) + '|' + state.kRev;
      if (kLoteSig.get(it.id) === sig) continue;
      const a = await Knowledge.assess(it);
      const issues = Knowledge.qualityIssues(a, f => ((CATS[it.cat].fields.find(x => x.key === f)) || { label: f }).label);
      if (JSON.stringify(kIssues.get(it.id) || []) !== JSON.stringify(issues)) { kIssues.set(it.id, issues); changed = true; }
      const sg = a.suggestions.map(x => ({ kind: x.kind, field: x.field, from: x.from, to: x.to, level: x.level, status: x.status, confidence: x.confidence, why: x.why }));
      if (JSON.stringify(state.ksugById.get(it.id) || []) !== JSON.stringify(sg)) { state.ksugById.set(it.id, sg); changed = true; }
      kLoteSig.set(it.id, sig);
      if (++n % 20 === 0) await new Promise(r => setTimeout(r, 0));
    }
    /* Correcciones que la aplicación hizo sola (reglas seguras o equivalencias confirmadas) en los productos de estos productos. */
    const ids = new Set(state.lote.map(x => x.id));
    const auto = (await Knowledge.listCorrections({ limit: 300 })).filter(c => c.kind === 'auto' && c.status === 'applied' && ids.has(c.itemId));
    const asig = JSON.stringify(auto.map(c => c.id));
    if (asig !== state.kAutoSig) { state.kAutoSig = asig; state.kAuto = auto; changed = true; }
    if (changed) { state.kRev++; kLoteSig.clear(); renderLote(); }
  } catch (e) { if (window.console) console.error(e); }
}

/* ---- Sugerencias en el formulario ---- */
function knowledgeHtml(key, val) {
  const a = state.kA; if (!a || state.kASig !== UX.itemSig(formItem()) && !(a.fields[key] && a.fields[key].typed === val)) return { info: '', action: '' };
  let info = '', action = '';
  const f = a.fields[key];
  if (f && f.typed === val) {
    if (f.state === 'trusted' || f.state === 'confirmed') info += `<span class="fknow"><b>Conocido:</b> ${esc(f.entity.canonicalValue)} · ${esc(window.FichasKnowledge.STATUS_LABEL[f.entity.status])} ${Math.round(f.entity.confidence * 100)} %</span>`;
    else if (f.state === 'known') info += `<span class="fknow"><b>Visto antes:</b> ${esc(f.entity.canonicalValue)} · observado ${Math.round(f.entity.confidence * 100)} % (aún sin confirmar)</span>`;
    else if (f.state === 'new') info += `<span class="fknow">Nuevo para la aplicación: lo aprenderá al guardar.</span>`;
    else if (f.state === 'unknown') action += `<span class="fknow fknow--warn">No aparece en lo aprendido. ${esc(f.note || 'Verifica el dato.')}</span>`;
    else if (f.state === 'conflict') action += `<span class="fknow fknow--warn">Hay conocimiento en conflicto para este dato.</span>`;
    else if (f.state === 'rejected') action += `<span class="fknow fknow--bad">Una persona rechazó este valor antes.</span>`;
  }
  a.suggestions.filter(s => s.field === key && (s.from || '') === (val || '') && !state.kDismissed.has(`${s.field}|${s.from}|${s.to}`)).forEach(s => {
    const idx = state.ksugs.push(s) - 1;
    action += `<span class="fknow fknow--${s.level >= 4 ? 'bad' : 'warn'}"><b>${esc(s.levelName)}:</b> «${esc(s.to)}». ${esc(s.why)} <button type="button" class="btn btn--quiet" data-ksug="${idx}">${s.level >= 4 ? 'Revisar y usar' : 'Usar'}</button><button type="button" class="btn btn--quiet" data-kno="${idx}">No</button></span>`;
  });
  return { info, action };
}
async function applySuggestion(s) {
  try {
    const before = state.v[s.field] || '';
    state.v[s.field] = s.to; const el = document.getElementById('f-' + s.field); if (el) el.value = s.to;
    if (state.aiFlags[s.field]) delete state.aiFlags[s.field];
    if (s.relationId) await Knowledge.confirm(s.relationId, { productRef: state.sku });
    else if (s.entityId) await Knowledge.confirm(s.entityId, { productRef: state.sku });
    if (before.trim() && s.kind !== 'fill') await Knowledge.recordManualCorrection({ field: s.field, original: before, corrected: s.to, item: formItem() });
    state.kRev++; renderOutputs();
    notify(`Se usó «${s.to}». Quedó registrado como confirmación tuya.`, 'ok');
  } catch (e) { if (window.console) console.error(e); notify(UX.friendlyError(e, 'aplicar la sugerencia').message, 'error'); }
}
async function bulkConfirmKnowledge(ids) {
  let okCount = 0, failCount = 0;
  for (const id of ids) {
    try { const r = await Knowledge.confirm(id, { note: 'bulk' }); if (r && r.ok === false) failCount++; else okCount++; }
    catch (e) { failCount++; }
  }
  return { ok: okCount > 0 || failCount === 0, count: okCount, failCount };
}
async function dismissSuggestion(s) {
  try {
    state.kDismissed.add(`${s.field}|${s.from}|${s.to}`);
    persist('fichas.k.dismissed.v1', [...state.kDismissed].slice(-2000));
    if (s.relationId) await Knowledge.reject(s.relationId, { productRef: state.sku, note: 'sugerencia rechazada' });
    state.kRev++; renderFieldMeta();
    notify(s.relationId ? 'Entendido: no volveré a sugerir esa relación con tanta confianza.' : 'Sugerencia descartada.', 'ok');
  } catch (e) { if (window.console) console.error(e); notify(UX.friendlyError(e, 'registrar tu respuesta').message, 'error'); }
}

/* ---- Interfaz de conocimiento ---- */
const KSTAT_ICON = { trusted: '★', confirmed: '✓', observed: '○', normalized: '≈', suggested: '?', inferred: '~', rejected: '✕', conflicted: '⚠' };
const KSTAT_TINT = { trusted: 'ok', confirmed: 'ok', suggested: 'warn', inferred: 'warn', rejected: 'bad', conflicted: 'conflict' };
const pct = n => Math.round((n || 0) * 100);
function kCard(r, why) {
  const K = window.FichasKnowledge, open = state.kOpen.has(r.id), ev = r.evidenceBy || {};
  const label = r.type && K.TYPE_LABEL[r.type] ? K.TYPE_LABEL[r.type] : (r.predicate ? 'Relación' : 'Alias');
  const title = r.canonicalValue || (r.alias ? `«${r.alias}» → ${r.canonicalValue}` : r.id);
  const tint = KSTAT_TINT[r.status] ? ` kcard--${KSTAT_TINT[r.status]}` : '';
  return `<article class="kcard${tint}" data-kid="${esc(r.id)}"><h3>${esc(label)}: ${esc(title)}</h3>`
    + `<div class="kmeta"><span class="kchip kchip--${esc(r.status)}"><span aria-hidden="true">${KSTAT_ICON[r.status] || ''}</span> ${esc(K.STATUS_LABEL[r.status] || r.status)}</span> · Confianza ${pct(r.confidence)} % · ${ev.confirmed || 0} confirmación(es), ${ev.rejected || 0} rechazo(s), ${ev.observed || 0} observación(es)</div>`
    + `<div class="kbar" role="img" aria-label="Confianza ${pct(r.confidence)} por ciento"><i style="width:${pct(r.confidence)}%"></i></div>`
    + (open && why ? `<div class="kwhy"><p><strong>¿Por qué la aplicación sabe esto?</strong></p><p>${esc(why.summary)}</p>`
      + (why.breakdown.length ? `<ul>${why.breakdown.map(b => `<li>${esc(b.label)}: ${b.points > 0 ? '+' : ''}${b.points}</li>`).join('')}</ul>` : '')
      + (why.notes.length ? `<p class="hint">${esc(why.notes.join('; '))}.</p>` : '') + `<p class="hint">${esc(why.formula)}</p>`
      + (why.evidence.length ? `<p><strong>Evidencia (${why.evidenceTotal}):</strong></p><ul>${why.evidence.slice(0, 8).map(e => `<li>${esc(String(e.createdAt).slice(0, 10))} · ${esc(e.kind)} · ${esc(e.source)}${e.productRef ? ` · ${esc(e.productRef)}` : ''}${e.superseded ? ' · reemplazada' : ''}</li>`).join('')}</ul>` : '')
      + `</div>` : '')
    + `<div class="actions"><button type="button" class="btn btn--quiet" data-kwhy="${esc(r.id)}" aria-expanded="${open}">${open ? 'Ocultar evidencia' : 'Ver evidencia'}</button>`
    + `<button type="button" class="btn" data-kconfirm="${esc(r.id)}">Confirmar</button><button type="button" class="btn" data-kreject="${esc(r.id)}">Rechazar</button>`
    + (r.type ? `<button type="button" class="btn btn--quiet" data-kedit="${esc(r.id)}">Editar</button>` : '') + `</div></article>`;
}
async function renderKnowledge() {
  if (!Knowledge) return;
  const seq = ++kRenderSeq;
  try {
    await Knowledge.init();
    const K = window.FichasKnowledge, st = await Knowledge.stats();
    if (seq !== kRenderSeq) return;
    renderKnowledgeStatus(Knowledge.status());
    const sel = (id, opts, labelAll) => { const el = $(id); if (el && el.options.length <= 1) opts.forEach(([v, l]) => el.add(new Option(l, v))); };
    sel('#k-type', K.TYPES.map(t => [t, K.TYPE_LABEL[t]])); sel('#k-status-f', Object.values(K.STATUS).map(s => [s, K.STATUS_LABEL[s]]));
    const dt = $('#k-dict-type'); if (dt && !dt.options.length) K.TYPES.filter(t => !['product', 'concentration'].includes(t)).forEach(t => dt.add(new Option(K.TYPE_LABEL[t], t)));
    $('#k-auto').checked = !!st.settings.autoCorrect;
    $('#k-stats').innerHTML = [['Entidades', st.entities], ['Relaciones', st.relationships], ['Alias', st.aliases], ['Evidencias', st.evidence], ['Confirmados', (st.byStatus.confirmed || 0) + (st.byStatus.trusted || 0)], ['Conflictos abiertos', st.conflictsOpen]].map(([l, v]) => `<div><span>${esc(l)}</span><strong>${esc(v)}</strong></div>`).join('');
    /* conflictos */
    const conflicts = await Knowledge.listConflicts(); const details = [];
    for (const c of conflicts.slice(0, 10)) { const d = await Knowledge.conflictDetail(c.id); if (d) details.push(d); }
    $('#k-conflicts').innerHTML = details.length ? `<h3>Conflictos por resolver (${conflicts.length})</h3>` + details.map(d => `<article class="kcard kcard--conflict"><h3>${esc(d.subject)} → ¿cuál es correcto?</h3><p class="hint">La aplicación no elige sola cuando dos relaciones se contradicen.</p>${d.options.map(o => `<div class="kopt"><strong>${esc(o.label)}</strong> · ${pct(o.confidence)} % · ${esc(window.FichasKnowledge.STATUS_LABEL[o.status] || o.status)}<br><span class="hint">${esc(o.why.because.join('; '))}. Última evidencia: ${esc(String(o.lastAt).slice(0, 10))}.</span><div class="actions"><button type="button" class="btn btn--primary" data-kresolve="${esc(d.conflict.id)}" data-kopt="${esc(o.id)}">Este es el correcto</button></div></div>`).join('')}</article>`).join('') : '';
    /* reglas y alias por revisar */
    const rules = await Knowledge.listRules();
    $('#k-rules').innerHTML = rules.length ? `<h3>Correcciones tuyas por decidir (${rules.length})</h3>` + rules.map(r => `<article class="kcard"><p>Cambiaste «${esc(r.original)}» por «${esc(r.corrected)}» (${esc(fieldLabel(r.field))}).${r.critical ? ' <strong>Es un dato crítico: solo se sugerirá, nunca se aplicará sola.</strong>' : ''}</p><div class="actions"><button type="button" class="btn btn--primary" data-krule="${esc(r.id)}" data-kyes="1">Recordarlo para productos similares</button><button type="button" class="btn" data-krule="${esc(r.id)}" data-kyes="0">No</button></div></article>`).join('') : '';
    const aliases = await Knowledge.listAliases();
    $('#k-aliases').innerHTML = aliases.length ? `<h3>Alias sugeridos por revisar (${aliases.length})</h3>` + aliases.map(a => kCard(a, state.kOpen.has(a.id) ? kWhyCache.get(a.id) : null)).join('') : '';
    /* resultados: agrupados por tipo, con confirmación masiva por grupo y para las de alta confianza */
    const f = state.kFilter; const filtered = !!(f.text || f.type || f.status);
    const rows = await Knowledge.search({ text: f.text, type: f.type, status: f.status, limit: filtered ? 30 : 120 });
    const whys = {}; for (const r of rows) if (state.kOpen.has(r.id)) whys[r.id] = await Knowledge.why(r.id);
    for (const a of aliases) if (state.kOpen.has(a.id)) kWhyCache.set(a.id, await Knowledge.why(a.id));
    if (seq !== kRenderSeq) return;
    if (!rows.length) {
      $('#k-results').innerHTML = `<p class="empty-state">${st.entities ? 'Ningún conocimiento coincide con tu búsqueda.' : 'Todavía no hay conocimiento. Se genera solo al guardar productos, o pulsa «Aprender de los productos actuales».'}</p>`;
    } else {
      const ACTIONABLE = new Set(['observed', 'suggested', 'inferred']);
      const highConf = rows.filter(r => ACTIONABLE.has(r.status) && r.confidence >= 0.9);
      const bulkBar = highConf.length ? `<div class="bulkbar"><div class="bulkbar-copy"><span class="lead">${esc(highConf.length)} ficha(s) de alta confianza (&ge; 90&nbsp;%) listas para confirmar</span><span class="fine">De ${esc(rows.length)} mostradas aquí.</span></div><div class="bulkbar-actions"><button type="button" class="btn btn--primary" data-kbulk="${esc(highConf.map(r => r.id).join(','))}">Confirmar las de alta confianza (${highConf.length})</button></div></div>` : '';
      const groups = K.TYPES.map(type => ({ type, label: K.TYPE_LABEL[type] || type, items: rows.filter(r => r.type === type) })).filter(g => g.items.length);
      const groupHtml = groups.map(g => {
        const actionable = g.items.filter(r => ACTIONABLE.has(r.status));
        const bulkBtn = actionable.length ? `<button type="button" class="btn btn--quiet btn--sm" data-kbulk="${esc(actionable.map(r => r.id).join(','))}">Confirmar todas (${actionable.length})</button>` : '';
        return `<section class="kgroup"><div class="kgroup-head"><h4>${esc(g.label)} <span class="kgroup-count">${g.items.length}</span></h4>${bulkBtn}</div><div class="kgrid">${g.items.map(r => kCard(r, whys[r.id])).join('')}</div></section>`;
      }).join('');
      $('#k-results').innerHTML = `<h3>${filtered ? 'Resultados' : 'Aprendido recientemente'} (${rows.length})</h3>${bulkBar}${groupHtml}`;
    }
    /* correcciones */
    const corr = await Knowledge.listCorrections({ limit: 30 });
    $('#k-corrections').innerHTML = corr.length ? `<ul>${corr.map(c => `<li>${esc(String(c.createdAt).slice(0, 16).replace('T', ' '))} · ${esc(fieldLabel(c.field))}: «${esc(c.original)}» → «${esc(c.corrected)}» · ${c.kind === 'auto' ? 'automática' : 'manual'} (${esc(c.rule)}) · ${c.status === 'reverted' ? 'revertida' : `<button type="button" class="btn btn--quiet" data-krevert="${esc(c.id)}">Revertir</button>`}</li>`).join('')}</ul>` : '<p class="hint">Todavía no hay correcciones.</p>';
    state.kPanelOpen = true;
  } catch (e) { if (window.console) console.error(e); $('#k-results').innerHTML = `<p class="note note--bad">${esc(UX.friendlyError(e, 'cargar el conocimiento').message)}</p>`; }
}
let kSearchTimer = null;
const kSearchInput = () => { clearTimeout(kSearchTimer); kSearchTimer = setTimeout(() => { state.kFilter = { text: $('#k-q').value, type: $('#k-type').value, status: $('#k-status-f').value }; renderKnowledge(); }, 200); };
$('#k-q').addEventListener('input', kSearchInput); $('#k-type').addEventListener('change', kSearchInput); $('#k-status-f').addEventListener('change', kSearchInput);
$('#conocimiento').addEventListener('click', async e => {
  const t = e.target.closest && e.target.closest('button'); if (!t || !Knowledge) return;
  const d = t.dataset;
  const act = async (fn, okMsg) => { try { const r = await fn(); if (r && r.ok === false) { notify(r.error || 'No se pudo completar la acción.', 'error'); return; } if (okMsg) notify(typeof okMsg === 'function' ? okMsg(r) : okMsg, 'ok'); state.kRev++; await renderKnowledge(); scheduleKnowledgeAssess(); scheduleLoteKnowledge(); } catch (err) { if (window.console) console.error(err); notify(UX.friendlyError(err, 'completar la acción').message, 'error'); } };
  if (d.kwhy) { if (state.kOpen.has(d.kwhy)) state.kOpen.delete(d.kwhy); else state.kOpen.add(d.kwhy); await renderKnowledge(); const b = document.querySelector(`#conocimiento [data-kwhy="${(typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(d.kwhy) : d.kwhy}"]`); if (b) b.focus(); }
  else if (d.kbulk) { const ids = d.kbulk.split(',').filter(Boolean); if (ids.length) act(() => bulkConfirmKnowledge(ids), r => r.failCount ? `Se confirmaron ${r.count} ficha(s); ${r.failCount} no se pudieron confirmar.` : `Se confirmaron ${r.count} ficha(s). Quedó registrado como confirmación tuya.`); }
  else if (d.kconfirm) act(() => Knowledge.confirm(d.kconfirm, { note: 'panel' }), 'Confirmado. La confianza se actualizó con tu evidencia.');
  else if (d.kreject) act(() => Knowledge.reject(d.kreject, { note: 'panel' }), 'Rechazado. Queda como evidencia negativa; no se borró nada.');
  else if (d.kedit) { const rec = (await Knowledge.search({ text: '', limit: 1 }), await Knowledge.db.get('entities', d.kedit)); if (!rec) return; const v = await promptDialog({ title: 'Editar valor canónico', message: 'Solo puedes ajustar mayúsculas, acentos o espacios. Para otro nombre usa un alias.', value: rec.canonicalValue }); if (v != null) act(() => Knowledge.edit(d.kedit, { canonicalValue: v }), 'Valor actualizado.'); }
  else if (d.kresolve) act(() => Knowledge.resolveConflict(d.kresolve, d.kopt), 'Conflicto resuelto. Las demás opciones quedaron como evidencia negativa.');
  else if (d.krule) act(() => Knowledge.resolveRule(d.krule, d.kyes === '1'), d.kyes === '1' ? 'Listo: la aplicación lo recordará.' : 'Entendido: no se usará.');
  else if (d.krevert) act(async () => { const r = await Knowledge.revertCorrection(d.krevert); if (r.ok) { const c = r.correction; state.lote.forEach(it => { if ((c.itemId && it.id === c.itemId) && it.v && it.v[c.field] === c.corrected) { it.v[c.field] = c.original; } }); persist('fichas.lote.v1', state.lote); renderLote(); renderOutputs(); } return r; }, 'Corrección revertida: se restauró el valor original.');
});
$('#k-auto').addEventListener('change', async e => { try { await Knowledge.setSettings({ autoCorrect: e.target.checked }); notify(e.target.checked ? 'Se aplicarán correcciones seguras al guardar (siempre con el original conservado).' : 'Solo se sugerirá; nada se corregirá solo.', 'ok'); } catch (err) { notify(UX.friendlyError(err, 'guardar el ajuste').message, 'error'); } });
$('#k-learn').addEventListener('click', ev => withBusy(ev.currentTarget, async () => {
  if (!state.lote.length) { notify('No hay productos: no hay de qué aprender.', 'warn'); return; }
  const r = await learn(state.lote, { source: 'lote' });
  if (r.ok === false) { notify(r.error, 'error'); return; }
  notify(`Se aprendió de ${pl(r.products, 'producto', 'productos')}. Lo que ya se conocía no se duplica.`, 'ok'); await renderKnowledge();
}, 'aprender de los productos'));
$('#k-integrity').addEventListener('click', ev => withBusy(ev.currentTarget, async () => {
  const r = await Knowledge.integrity();
  notify(r.ok ? `Integridad correcta: ${r.entities} entidades, sin referencias rotas.` : `Se encontraron ${r.total} problema(s) de integridad.`, r.ok ? 'ok' : 'warn');
}, 'verificar la integridad'));
$('#k-dict-add').addEventListener('click', ev => withBusy(ev.currentTarget, async () => {
  const text = $('#k-dict-text').value; if (!text.trim()) { notify('Escribe al menos una equivalencia.', 'warn'); return; }
  const r = await Knowledge.importDictionary(text, $('#k-dict-type').value, {});
  if (r.skipped) notify('Ese diccionario ya se había importado.', 'warn'); else { notify(`${r.count} equivalencia(s) importadas como confirmadas.`, 'ok'); $('#k-dict-text').value = ''; state.kRev++; await renderKnowledge(); }
}, 'importar el diccionario'));
$('#k-reset').addEventListener('click', async () => {
  const ok = await confirmDialog({ title: '¿Reiniciar el conocimiento?', message: 'Se borrará todo lo que la aplicación aprendió (entidades, alias, relaciones, evidencia y correcciones). Tus productos no se tocan. Descarga antes un respaldo si quieres conservarlo.', confirmLabel: 'Reiniciar', danger: true });
  if (!ok) return;
  try { await Knowledge.reset(); kIssues.clear(); kLoteSig.clear(); state.kA = null; state.kRev++; await renderKnowledge(); renderOutputs(); renderLote(); notify('Conocimiento reiniciado.', 'ok'); }
  catch (e) { if (window.console) console.error(e); notify(UX.friendlyError(e, 'reiniciar el conocimiento').message, 'error'); }
});
/* Cohere: sugiere alias; lo que propone queda SUGGESTED y pasa por tu revisión. Reutiliza la llave y el cliente de la app. */
$('#k-ai').addEventListener('click', ev => withBusy(ev.currentTarget, async () => {
  if (!getKey()) { notify('Primero guarda tu llave de Cohere en el asistente de IA.', 'warn'); return; }
  const rare = await Knowledge.search({ status: 'observed', limit: 60 });
  const items = rare.filter(r => ['substance', 'laboratory', 'brand', 'manufacturer', 'pharmaceuticalForm'].includes(r.type)).slice(0, 15).map(r => ({ type: r.type, value: r.canonicalValue }));
  if (!items.length) { notify('No hay valores observados que comparar todavía.', 'warn'); return; }
  const r = await Knowledge.aiSuggestAliases({ items, chat: AI.chat, apiKey: getKey(), model: aiModel(), onCall: () => bumpCalls('extract') });
  if (!r.ok) { notify(UX.friendlyError(new Error(r.error), 'pedir sugerencias a la IA').message, 'error'); return; }
  notify(r.created ? `La IA sugirió ${r.created} alias. Revísalos: no cuentan como verdad hasta que los confirmes.` : 'La IA no encontró equivalencias claras.', r.created ? 'ok' : 'warn');
  state.kRev++; await renderKnowledge();
}, 'pedir sugerencias a la IA'));
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('button'); if (!t || !Knowledge) return;
  if (t.dataset.ksug !== undefined) applySuggestion(state.ksugs[+t.dataset.ksug]);
  if (t.dataset.kno !== undefined) dismissSuggestion(state.ksugs[+t.dataset.kno]);
});
if (Knowledge) {
  Knowledge.init().then(async st => {
    state.kReady = true; renderKnowledgeStatus(Knowledge.status());
    await bootstrapKnowledge(); renderKnowledgeStatus(Knowledge.status());
    scheduleKnowledgeAssess(); scheduleLoteKnowledge();
  }).catch(e => { if (window.console) console.error(e); const b = $('#k-status'); if (b) { b.className = 'note note--bad'; b.textContent = UX.friendlyError(e, 'abrir el conocimiento').message; } });
}
window.__fichasKnowledge = () => ({ engine: Knowledge, issues: kIssues, rev: () => state.kRev });

/* Contadores de caché (solo lectura): permiten comprobar que filtrar o expandir no recalcula el lote. */
window.__fichasStats = () => ({ assess: { ...assessStats }, current: { ...currentMemo.stats } });

/* ---------- Área terapéutica sugerida por IA ----------
 * Clasificación interna con lista cerrada. La IA solo propone; el valor entra al formulario cuando la persona pulsa «Aplicar». */
function renderAreaSuggest() {
  const out = $('#area-ai-out'); if (!out) return;
  const s = state.areaSuggest;
  if (!s) { out.innerHTML = ''; return; }
  if (s.error) { out.innerHTML = `<p class="hint">${esc(s.error)}</p>`; return; }
  const src = s.source;
  const rows = s.areas.map((a, i) => `<li><span><b>${esc(a.area)}</b><span class="ai-why">${esc(a.motivo)}</span></span><button type="button" class="btn" data-areaapply="${i}">Aplicar</button></li>`);
  if (s.atc) rows.push(`<li><span><b>Código ATC ${esc(s.atc)}</b><span class="ai-why">${src && src.verified ? 'Verificado en el diccionario.' : 'Verifícalo en el índice ATC de la OMS antes de aplicarlo.'}</span></span><button type="button" class="btn" data-areaapply="atc">Aplicar</button></li>`);
  const head = src ? (src.verified ? `<strong>Diccionario verificado.</strong> Fuente: ${esc(src.fuente)}. Verificó: ${esc(src.por)}.` : '<strong>Diccionario, sin verificar.</strong> Compara el código con el índice ATC de la OMS y verifícalo en Ajustes, Clasificación.') : '<strong>Sugerencia de IA, sin verificar.</strong> Compara el código con el índice ATC de la OMS antes de aplicarlo.';
  out.innerHTML = rows.length ? `<div class="note ${src && src.verified ? 'note--ok' : 'note--warn'}"><p>${head} Es una clasificación interna; no sale en ningún texto.</p></div><ul>${rows.join('')}</ul>` : '<p class="hint">No hay una clasificación segura para este producto. Elige el área a mano.</p>';
}
async function suggestArea() {
  const key = getKey(), btn = $('#area-ai');
  if (!key) { state.areaSuggest = { error: 'Falta la llave de Cohere. Agrégala en Ajustes (engrane), pestaña IA.' }; renderAreaSuggest(); return; }
  const c = CATS[state.cat];
  if (!hasAny(c)) { state.areaSuggest = { error: 'Captura primero la marca y el producto.' }; renderAreaSuggest(); return; }
  const known = state.cat === 'med' ? Clasif.lookup(state.clasif, state.v.principio) : null;
  if (known) {
    const areas = [known.area, known.area2].filter(Boolean).map(a => ({ area: a, motivo: known.verified ? 'Del diccionario verificado' : 'Del diccionario, sin verificar' }));
    state.areaSuggest = { areas, atc: known.atc, source: { verified: known.verified, fuente: known.row.fuente || 'sin fuente', por: known.row.por } };
    renderAreaSuggest(); return;
  }
  btn.disabled = true; $('#area-ai-out').innerHTML = '<p class="hint">Consultando a la IA...</p>';
  try {
    const name = computeFor(state.cat, state.v, keepSet(), state.meta).title.title;
    const r = await AI.aiArea({ apiKey: key, model: aiModel(), cat: state.cat, name, fields: state.v, onCall: () => bumpCalls('comp') });
    state.areaSuggest = { areas: r.areas, atc: state.cat === 'med' ? r.atc : '' };
  } catch (err) { state.areaSuggest = { error: UX.friendlyError(err, 'sugerir el área').message }; }
  renderAreaSuggest();
  const b = $('#area-ai'); if (b) b.disabled = false;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#area-ai, [data-areaapply]'); if (!b) return;
  if (b.id === 'area-ai') { suggestArea(); return; }
  const s = state.areaSuggest; if (!s || !s.areas) return;
  const k = b.dataset.areaapply, c = CATS[state.cat], has = key => c.fields.some(f => f.key === key);
  let field, value;
  if (k === 'atc') { if (!has('atc')) return; field = 'atc'; value = s.atc; }
  else {
    const a = s.areas[Number(k)]; if (!a) return;
    field = !state.v.area ? 'area' : (!state.v.area2 && has('area2') && state.v.area !== a.area ? 'area2' : 'area');
    value = a.area;
  }
  state.v[field] = value;
  if (field === 'atc' && !s.source && state.cat === 'med' && state.v.principio && !Clasif.find(state.clasif, state.v.principio)) {
    Clasif.upsert(state.clasif, { principio: state.v.principio, atc: value, fuente: 'Sugerido por IA, sin verificar' });
    saveClasif(); renderClasif();
    setTimeout(() => toast('El ATC se guardó en el diccionario como sin verificar. Verifícalo en Ajustes, Clasificación.'), 1200);
  }
  state.audit.push(Anomalies.event('area_aplicada_desde_ia', null, { field, value, sku: state.sku || '' })); state.audit = trimAudit(state.audit); persist('fichas.audit.v1', state.audit);
  renderForm(); renderOutputs();
  toast(`${labelOf(c, field)}: ${value}`);
});

/* ---------- Diccionario de clasificación (principio activo → ATC y área) ----------
 * Solo las filas verificadas (fuente, persona y fecha) llenan solas el ATC y el área, y solo en campos vacíos. */
const saveClasif = () => persist('fichas.clasif.v1', state.clasif);
function applyClasif() {
  const note = $('#clasif-note'); if (note) note.textContent = '';
  if (state.cat !== 'med' || !state.v.principio) return false;
  const l = Clasif.lookup(state.clasif, state.v.principio); if (!l) return false;
  if (!l.verified) { if (note) note.textContent = `«${l.row.principio}» está en el diccionario sin verificar (ATC ${l.atc || 'sin código'}). No se aplica solo: usa «Sugerir con IA» para verlo.`; return false; }
  const set = (k, v) => { if (!v || state.v[k]) return false; state.v[k] = v; const el = $('#f-' + k); if (el) el.value = v; return true; };
  const changed = [set('atc', l.atc), set('area', l.area), set('area2', l.area2)].some(Boolean);
  if (changed) {
    if (note) note.textContent = `Completado desde el diccionario verificado. Fuente: ${l.row.fuente}. Verificó: ${l.row.por}.`;
    state.audit.push(Anomalies.event('clasificacion_desde_diccionario', null, { principio: l.row.principio, atc: l.atc, fuente: l.row.fuente, por: l.row.por })); state.audit = trimAudit(state.audit); persist('fichas.audit.v1', state.audit);
    renderOutputs();
  }
  return changed;
}
function inputDialog(o) {
  return new Promise(resolve => {
    const prev = document.activeElement, id = 'idlg-' + Math.random().toString(36).slice(2, 7);
    const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'input-dlg';
    scrim.innerHTML = `<div class="cdlg" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><h3 id="${id}-t">${esc(o.title)}</h3><p>${esc(o.message)}</p>${o.fields.map(f => `<div class="field"><label for="${id}-${f.key}">${esc(f.label)}</label>${f.options ? `<select id="${id}-${f.key}" data-k="${f.key}">${f.options.map(([val, lab]) => `<option value="${esc(val)}">${esc(lab)}</option>`).join('')}</select>` : `<input type="${f.type || 'text'}" id="${id}-${f.key}" data-k="${f.key}" value="${esc(f.value || '')}" autocomplete="off" placeholder="${esc(f.ph || '')}">`}</div>`).join('')}<p class="status bad" id="${id}-e" role="alert"></p><div class="actions"><button type="button" class="btn" data-id="no">Cancelar</button><button type="button" class="btn btn--primary" data-id="yes">${esc(o.confirmLabel || 'Aceptar')}</button></div></div>`;
    document.body.appendChild(scrim);
    const done = v => { document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } resolve(v); };
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); done(null); } }
    document.addEventListener('keydown', onKey, true);
    scrim.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-id]'); if (!b) return;
      if (b.dataset.id === 'no') return done(null);
      const vals = Object.fromEntries([...scrim.querySelectorAll('[data-k]')].map(i => [i.dataset.k, i.value.trim()]));
      const err = o.validate ? o.validate(vals) : '';
      if (err) { scrim.querySelector('[role="alert"]').textContent = err; return; }
      done(vals);
    });
    const first = scrim.querySelector('input,select'); if (first) first.focus();
  });
}
const cloneClasif = () => JSON.parse(JSON.stringify(state.clasif));
function renderClasif() {
  const box = $('#cl-body'); if (!box) return;
  const rows = state.clasif.rows;
  if (!rows.length) { box.innerHTML = '<div class="empty-state"><p><strong>El diccionario está vacío.</strong></p><p class="hint">Agrega filas a mano, importa un CSV o descarga la plantilla con los principios activos de tus productos.</p></div>'; return; }
  const ver = rows.filter(r => r.estado === 'verificado').length;
  box.innerHTML = `<p class="hint"><strong>${rows.length}</strong> fila(s) · <strong>${ver}</strong> verificada(s) · ${rows.length - ver} sin verificar.</p>`
    + rows.slice().sort((a, b) => a.principio.localeCompare(b.principio)).map(r => {
      const area = r.area || Clasif.areaFromAtc(r.atc) || 'sin área', v = r.estado === 'verificado';
      return `<div class="cl-row" data-key="${esc(r.key)}"><div><b>${esc(r.principio)}</b> <span class="tag tag--${v ? 'ok' : 'warn'}">${v ? 'Verificado' : 'Sin verificar'}</span><br><span class="hint">ATC ${esc(r.atc || '—')} · ${esc(area)}${r.area2 ? ' · ' + esc(r.area2) : ''}<br>Fuente: ${esc(r.fuente || 'sin fuente')}${v ? ` · Verificó ${esc(r.por)} el ${esc(String(r.el).slice(0, 10))}` : ''}</span></div>`
        + `<div class="ops"><button type="button" class="btn btn--quiet" data-cl="${v ? 'unverify' : 'verify'}">${v ? 'Quitar verificación' : 'Verificar'}</button><button type="button" class="btn btn--quiet" data-cl="edit">Editar ATC</button><button type="button" class="btn btn--quiet" data-cl="del">Quitar</button></div></div>`;
    }).join('');
}
const clStatus = (msg, bad) => { const s = $('#cl-status'); if (s) { s.className = 'status' + (bad ? ' bad' : ''); s.textContent = msg; } };
$('#cl-add').addEventListener('click', () => {
  const r = Clasif.upsert(state.clasif, { principio: $('#cl-principio').value, atc: $('#cl-atc').value, fuente: $('#cl-fuente').value });
  if (!r.ok) { clStatus(r.reason, true); return; }
  saveClasif(); renderClasif(); clStatus(`«${r.row.principio}» agregado sin verificar.`);
  ['cl-principio', 'cl-atc', 'cl-fuente'].forEach(id => { $('#' + id).value = ''; });
});
$('#cl-export').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!state.clasif.rows.length) { clStatus('No hay filas para exportar.', true); return; }
  await saveFile('diccionario-clasificacion.csv', '﻿' + Clasif.toCsv(state.clasif), 'text/csv;charset=utf-8');
}, 'exportar el diccionario'));
$('#cl-tpl').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const faltan = Clasif.missing(state.clasif, state.lote.filter(it => it.cat === 'med').map(it => it.v && it.v.principio));
  if (!faltan.length) { clStatus('Todos los principios activos de Productos ya están en el diccionario.'); return; }
  const tmp = Clasif.empty(); faltan.forEach(p => Clasif.upsert(tmp, { principio: p, fuente: 'Pendiente de verificar en el índice ATC de la OMS' }));
  await saveFile('plantilla-clasificacion.csv', '﻿' + Clasif.toCsv(tmp), 'text/csv;charset=utf-8');
  clStatus(`Plantilla con ${faltan.length} principio(s) activo(s). Llena el código ATC, verifícalo y súbela con «Importar CSV».`);
}, 'descargar la plantilla'));
$('#cl-import-btn').addEventListener('click', () => $('#cl-import').click());
$('#cl-import').addEventListener('change', async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const res = Clasif.fromCsv(state.clasif, await f.text());
    if (res.error) { clStatus(res.error, true); return; }
    saveClasif(); renderClasif();
    clStatus(`Importadas ${res.added} fila(s) nuevas y ${res.updated} actualizadas.${res.skipped ? ` ${res.skipped} omitidas por datos inválidos.` : ''}${res.downgraded ? ` ${res.downgraded} marcadas «verificado» entraron sin verificar por falta de fuente, persona, fecha o ATC válido.` : ''}`, !!res.skipped);
  } catch (err) { clStatus(UX.friendlyError(err, 'importar el diccionario').message, true); }
});
$('#cl-body').addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-cl]'); if (!b) return;
  const key = b.closest('[data-key]').dataset.key, row = state.clasif.rows.find(r => r.key === key); if (!row) return;
  if (b.dataset.cl === 'del') Clasif.remove(state.clasif, key);
  else if (b.dataset.cl === 'unverify') Clasif.unverify(state.clasif, key);
  else if (b.dataset.cl === 'verify') {
    const v = await inputDialog({ title: `Verificar «${row.principio}»`, message: `Compara el código ${row.atc || '(sin código)'} con la fuente oficial y anota dónde lo verificaste.`, confirmLabel: 'Marcar verificado',
      fields: [{ key: 'fuente', label: 'Fuente', value: /pendiente|memoria|sugerido/i.test(row.fuente) ? '' : row.fuente, ph: 'Índice ATC OMS 2025' }, { key: 'por', label: 'Quién verificó', ph: 'Nombre' }],
      validate: x => Clasif.verify(cloneClasif(), key, x).reason || '' });
    if (!v) return;
    Clasif.verify(state.clasif, key, v);
    state.audit.push(Anomalies.event('clasificacion_verificada', null, { principio: row.principio, atc: row.atc, fuente: v.fuente, por: v.por })); state.audit = trimAudit(state.audit); persist('fichas.audit.v1', state.audit);
  } else if (b.dataset.cl === 'edit') {
    const v = await inputDialog({ title: `Editar el ATC de «${row.principio}»`, message: 'Si cambias el código de una fila verificada, vuelve a «sin verificar».', confirmLabel: 'Guardar',
      fields: [{ key: 'atc', label: 'Código ATC', value: row.atc, ph: 'A10BX16' }],
      validate: x => Clasif.upsert(cloneClasif(), { principio: row.principio, atc: x.atc }).reason || '' });
    if (!v) return;
    Clasif.upsert(state.clasif, { principio: row.principio, atc: v.atc });
  }
  saveClasif(); renderClasif();
});

/* ---------- Catálogo interno y complementos ----------
 * Los productos guardados quedan en un catálogo aparte de Productos (vaciar los productos no lo borra). Un complemento sin producto
 * principal queda «esperando» (estado interno, no se exporta). La IA solo propone; cada vínculo lo confirma una persona. */
const saveCatalog = () => persist('fichas.catalog.v1', state.catalog);
const catalogNow = () => new Date().toISOString();
const catalogRes = it => { try { return computeFor(it.cat, it.v, keepSet(), state.meta, { famVar: it.famVar }); } catch (e) { return null; } };
function catalogSync(items) {
  const touched = [];
  items.forEach(it => {
    const res = catalogRes(it);
    /* Los datos para relacionar se guardan ya normalizados (igual que en el CSV), para comparar manzanas con manzanas. */
    const r = Catalog.upsert(state.catalog, res ? { ...it, vt: res.vt.v } : it, res ? res.title.title : ((it.v && it.v.marca) || it.sku), catalogNow());
    if (!r.entry) return;
    touched.push(r.entry.sku);
    if (r.removed.length) {
      state.audit.push(Anomalies.event('complemento_desvinculado', it, { sku: r.entry.sku, motivo: 'dejó de ser elegible', parents: r.removed.map(l => l.p) }));
      state.audit = trimAudit(state.audit); persist('fichas.audit.v1', state.audit);
      setTimeout(() => toast(`${r.entry.sku} ya no puede ser complemento (receta o alta especialidad). Se quitaron sus vínculos.`, 'warn'), 0);
    }
  });
  if (touched.length) saveCatalog();
  renderCatalog();
  return touched;
}
const linkQueue = []; let linking = false;
function queueLinking(skus, force) {
  (skus || []).forEach(s => { if (!linkQueue.some(q => q.sku === s)) linkQueue.push({ sku: s, force: !!force }); });
  runLinkQueue();
}
async function runLinkQueue() {
  if (linking) return;
  linking = true;
  try { while (linkQueue.length) { const q = linkQueue.shift(); try { await offerLinks(q.sku, q.force); } catch (err) { if (window.console) console.error(err); } } }
  finally { linking = false; renderCatalog(); }
}
function linkDialog(o) {
  return new Promise(resolve => {
    const prev = document.activeElement, id = 'ld-' + Math.random().toString(36).slice(2, 7);
    const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'link-dlg';
    const items = o.options.map((x, i) => `<li><label class="check"><input type="checkbox" data-sku="${esc(x.sku)}" ${x.checked ? 'checked' : ''}><span><b>${esc(x.label)}</b> <small>${esc(x.sku)}</small>${x.motivo ? `<em class="ld-why">${esc(x.motivo)}</em>` : ''}</span></label></li>`).join('');
    scrim.innerHTML = `<div class="cdlg cdlg--wide" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><h3 id="${id}-t">${esc(o.title)}</h3><p>${esc(o.intro)}</p>${o.options.length ? `<ul class="ld-list">${items}</ul>` : ''}<div class="actions">${o.buttons.map(b => `<button type="button" class="btn ${b.primary ? 'btn--primary' : ''}" data-ld="${b.id}">${esc(b.label)}</button>`).join('')}</div></div>`;
    document.body.appendChild(scrim);
    const done = action => { const skus = [...scrim.querySelectorAll('input[data-sku]:checked')].map(i => i.dataset.sku); document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } resolve({ action, skus }); };
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); done('later'); } }
    document.addEventListener('keydown', onKey, true);
    scrim.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ld]'); if (b) done(b.dataset.ld); });
    const first = scrim.querySelector('[data-ld="link"]') || scrim.querySelector('button'); if (first) first.focus();
  });
}
/* La IA propone sobre una lista cerrada (máx. 150 candidatos, los más recientes). Sin llave, o si falla, la persona elige a mano. */
async function proposeLinks(mode, subject, candidates) {
  const key = getKey();
  if (!key) return { ai: false, matches: new Map() };
  const limited = candidates.slice().sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 150);
  try {
    const res = await AI.aiComplements({ apiKey: key, model: aiModel(), mode, subject: { name: subject.titulo || subject.nombre, cat: subject.cat, area: subject.area, area2: subject.area2, atc: subject.atc }, candidates: limited.map((c, i) => ({ id: i + 1, name: c.titulo || c.nombre, cat: c.cat, area: c.area, area2: c.area2, atc: c.atc })), onCall: () => bumpCalls('comp') });
    return { ai: true, matches: new Map(res.map(r => [limited[r.id - 1].sku, r.motivo])) };
  } catch (err) {
    toast('La IA no pudo proponer complementos: ' + UX.friendlyError(err, 'proponer complementos').message + ' Elige a mano.', 'warn');
    return { ai: false, matches: new Map() };
  }
}
const linkOptions = (cands, matches, subject) => {
  const mates = new Set(subject ? Catalog.routineMates(state.catalog, subject).map(x => x.sku) : []);
  const hit = cands.filter(c => matches.has(c.sku)), rest = cands.filter(c => !matches.has(c.sku)).sort((a, b) => (mates.has(b.sku) - mates.has(a.sku)) || a.nombre.localeCompare(b.nombre)).slice(0, 25);
  const why = c => mates.has(c.sku) ? `Completa la rutina: ${c.rutina} con ${subject.rutina}` : '';
  return [...hit.map(c => ({ sku: c.sku, label: c.nombre, motivo: 'Propuesto por IA: ' + (matches.get(c.sku) || 'sin motivo'), checked: true })), ...rest.map(c => ({ sku: c.sku, label: c.nombre, motivo: why(c), checked: false }))];
};
function applyLinks(parentSku, childSku, by, why) {
  const r = Catalog.link(state.catalog, parentSku, childSku, { by, at: catalogNow(), why });
  if (r.ok && !r.already) {
    state.audit.push(Anomalies.event('complemento_vinculado', null, { parent: parentSku, child: childSku, por: by, motivo: why || '' }));
    state.audit = trimAudit(state.audit); persist('fichas.audit.v1', state.audit);
  }
  return r;
}
/* Un complemento recién guardado: ¿de qué productos principales podría ser complemento? */
async function offerParents(e) {
  const cands = Catalog.candidateParents(state.catalog, e);
  if (!cands.length) {
    Catalog.setComp(state.catalog, e.sku, 'esperando'); saveCatalog(); renderCatalog();
    toast(`«${e.nombre}» queda esperando un producto principal. Cuando guardes uno, te preguntaré si es su complemento.`);
    return;
  }
  const { ai, matches } = await proposeLinks('child', e, cands);
  if (ai && !matches.size) {
    Catalog.setComp(state.catalog, e.sku, 'esperando'); saveCatalog(); renderCatalog();
    toast(`La IA no encontró un producto principal para «${e.nombre}». Queda esperando.`);
    return;
  }
  const r = await linkDialog({
    title: ai ? 'Este producto puede ser complemento' : 'Asignar como complemento',
    intro: ai ? `«${e.nombre}» podría ser complemento de estos productos. Marca los que sí.` : `«${e.nombre}»: elige de qué productos principales es complemento. La IA no está disponible, así que la lista es manual.`,
    options: linkOptions(cands, matches, e),
    buttons: [{ id: 'link', label: 'Vincular seleccionados', primary: true }, { id: 'wait', label: 'Dejar en espera' }, { id: 'indep', label: 'No es complemento' }, { id: 'later', label: 'Ahora no' }]
  });
  if (r.action === 'link' && r.skus.length) {
    r.skus.forEach(p => applyLinks(p, e.sku, matches.has(p) ? 'ia' : 'manual', matches.get(p)));
    saveCatalog(); toast(`«${e.nombre}» vinculado como complemento de ${pl(r.skus.length, 'producto', 'productos')}.`);
  } else if (r.action === 'link' || r.action === 'wait') { Catalog.setComp(state.catalog, e.sku, 'esperando'); saveCatalog(); toast('Queda esperando un producto principal.'); }
  else if (r.action === 'indep') { Catalog.setComp(state.catalog, e.sku, 'independiente'); saveCatalog(); toast('Marcado como producto que no es complemento.'); }
  renderCatalog();
}
/* Un producto principal recién guardado: ¿qué complementos podrían acompañarlo? */
async function offerChildren(p, force) {
  const waiting = Catalog.waitingChildren(state.catalog, p), others = Catalog.otherChildren(state.catalog, p);
  const cands = [...waiting, ...others];
  if (!cands.length || (!waiting.length && !force)) return;
  const { ai, matches } = await proposeLinks('parent', p, cands);
  if (ai && !matches.size) { if (force) toast('La IA no encontró complementos para este producto.'); return; }
  if (!ai && !waiting.length && !force) return;
  const options = linkOptions(waiting.concat(others), matches, p);
  const r = await linkDialog({
    title: ai ? 'Hay complementos para este producto' : 'Asignar complementos',
    intro: ai ? `«${p.nombre}» podría tener estos complementos del catálogo. Marca los que sí.` : `Hay ${pl(waiting.length, 'producto', 'productos')} esperando un producto principal. Elige cuáles son complemento de «${p.nombre}».`,
    options,
    buttons: [{ id: 'link', label: 'Vincular seleccionados', primary: true }, { id: 'later', label: 'Ahora no' }]
  });
  if (r.action === 'link' && r.skus.length) {
    r.skus.forEach(c => applyLinks(p.sku, c, matches.has(c) ? 'ia' : 'manual', matches.get(c)));
    saveCatalog(); toast(`${r.skus.length} complemento(s) vinculado(s) a «${p.nombre}».`);
  }
  renderCatalog();
}
async function offerLinks(sku, force) {
  let e = Catalog.find(state.catalog, sku); if (!e) return;
  if (e.elegible && (force || Catalog.status(state.catalog, e) === 'sin_evaluar')) await offerParents(e);
  e = Catalog.find(state.catalog, sku);
  if (e && Catalog.isParent(e)) await offerChildren(e, force);
}
function renderCatalog() {
  renderBell();
  const box = $('#cat-body'); if (!box) return;
  const c = state.catalog, L = Catalog.STATUS_LABEL;
  if (!c.entries.length) { box.innerHTML = '<div class="empty-state"><p><strong>El catálogo todavía está vacío.</strong></p><p class="hint">Los productos con SKU que guardes en Productos se agregan aquí solos. Vaciar los productos no los borra.</p></div>'; renderCatDrawer(); return; }
  const lk = Catalog.lk, eff = Catalog.effectiveRels(c);
  const nameOf = sku => { const x = Catalog.find(c, sku); return x ? x.nombre : sku; };
  const stOf = e => Catalog.status(c, e);
  const waiting = c.entries.filter(e => stOf(e) === 'esperando').length;
  const pendList = c.entries.filter(e => e.elegible && stOf(e) === 'sin_evaluar');
  const decide = [...pendList, ...c.entries.filter(e => stOf(e) === 'esperando')];
  /* Por decidir: lo que espera una confirmación tuya, con los botones a la vista. */
  const decideShown = state.catInboxAll ? decide : decide.slice(0, 5);
  const inbox = decide.length ? `<div class="cat-inbox"><h3>Por decidir (${decide.length})</h3><p class="hint">Solo lo que espera tu confirmación. Tú decides cada vínculo.</p>`
    + decideShown.map(e => `<div class="cat-ask" data-sku="${esc(e.sku)}"><div><b>${esc(e.sku)}</b> ${esc(e.nombre)}<span class="hint"> · ${stOf(e) === 'esperando' ? 'Esperando producto principal' : '¿Es complemento de algún producto principal?'}</span></div><div class="ops"><button type="button" class="btn btn--primary" data-cat-find="${esc(e.sku)}">Buscar principal</button><button type="button" class="btn btn--quiet" data-cat-indep="${esc(e.sku)}">No es complemento</button></div></div>`).join('')
    + (decide.length > 5 ? `<button type="button" class="linkbtn" data-cat-inboxall="1">${state.catInboxAll ? 'Ver menos' : `Ver los ${decide.length}`}</button>` : '') + '</div>' : '';
  /* Filtros y búsqueda */
  const tests = {
    todos: () => true,
    decidir: e => decide.includes(e),
    vinculado: e => stOf(e) === 'vinculado',
    principal: e => !e.elegible || e.padre,
    cargado: e => !!e.exportedAt
  };
  const label = { todos: 'Todos', decidir: 'Por decidir', vinculado: 'Vinculados', principal: 'Principales', cargado: 'Cargados a Magento' };
  const q = Catalog.lk(state.catQ);
  const filtered = c.entries.filter(e => (tests[state.catFilter] || tests.todos)(e) && (!q || lk(e.sku).includes(q) || lk(e.nombre).includes(q))).sort((a, b) => String(a.nombre).localeCompare(String(b.nombre)));
  const chips = Object.keys(label).map(k => `<button type="button" class="chip" data-cat-filter="${k}" aria-pressed="${state.catFilter === k}">${label[k]} (${c.entries.filter(tests[k]).length})</button>`).join('');
  const size = 25, pages = Math.max(1, Math.ceil(filtered.length / size));
  if (state.catPage >= pages) state.catPage = pages - 1;
  const shown = filtered.slice(state.catPage * size, state.catPage * size + size);
  const inlineMode = !drawerMode();
  const rows = shown.map(e => {
    const st = stOf(e), kids = Catalog.childrenOf(c, e.sku), pars = Catalog.parentsOf(c, e.sku), r = eff.get(lk(e.sku)) || { upsell: [], related: [] };
    const open = inlineMode ? state.catOpen.has(e.sku) : state.catDrawer === e.sku;
    const summary = [kids.length ? `${kids.length} compl.` : '', pars.length ? `de ${pars.length}` : '', r.upsell.length ? `${r.upsell.length} alt.` : '', r.related.length ? `${r.related.length} rel.` : ''].filter(Boolean).join(' · ') || '—';
    return `<tr class="click${open ? ' sel' : ''}" data-sku="${esc(e.sku)}"><td data-label="SKU">${esc(e.sku)}</td><td class="t" data-label="Producto">${esc(e.nombre)}${[e.area, e.area2].filter(Boolean).length ? `<span class="ld-why">${esc([e.area, e.area2].filter(Boolean).join(' · '))}${e.atc ? ' · ATC ' + esc(e.atc) : ''}</span>` : ''}</td>`
      + `<td data-label="Estado"><span class="status status--${st === 'esperando' ? 'warn' : st === 'vinculado' ? 'ok' : 'info'}">${esc(L[st])}</span></td><td data-label="Vínculos">${esc(summary)}</td>`
      + `<td class="ops"><button type="button" class="btn btn--quiet" data-cat-open="${esc(e.sku)}" aria-expanded="${open}">${open ? 'Ocultar' : 'Ver'}</button></td></tr>`
      + (inlineMode && open ? `<tr class="cat-detail"><td colspan="5">${catDetailHtml(e)}</td></tr>` : '');
  }).join('');
  box.innerHTML = `<p class="hint"><strong>${c.entries.length}</strong> producto(s) · <strong>${c.links.length}</strong> vínculo(s) · <strong>${waiting}</strong> esperando producto principal${pendList.length ? ` · ${pendList.length} sin evaluar` : ''}.</p>`
    + inbox
    + `<div class="actions"><button type="button" class="btn" id="cat-review"${pendList.length || waiting ? '' : ' disabled'}>Revisar pendientes</button></div>`
    + `<div class="cat-tools"><label class="sr-only" for="cat-q">Buscar en el catálogo</label><input type="search" id="cat-q" placeholder="Buscar SKU o nombre" value="${esc(state.catQ)}" autocomplete="off"><div class="chips" role="group" aria-label="Filtrar el catálogo">${chips}</div></div>`
    + (rows ? `<div class="lote-wrap"><table class="lote-table lote-table--compact"><thead><tr><th>SKU</th><th>Producto</th><th>Estado</th><th>Vínculos</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="empty-state">Ningún producto coincide.</p>')
    + (filtered.length > size ? `<div class="pager" role="navigation" aria-label="Páginas del catálogo"><span class="hint">Mostrando ${state.catPage * size + 1}–${state.catPage * size + shown.length} de ${filtered.length}</span><span class="spacer"></span><button type="button" class="btn btn--quiet" data-cat-page="-1"${state.catPage ? '' : ' disabled'} aria-label="Página anterior">‹</button><span class="hint">${state.catPage + 1} / ${pages}</span><button type="button" class="btn btn--quiet" data-cat-page="1"${state.catPage + 1 < pages ? '' : ' disabled'} aria-label="Página siguiente">›</button></div>` : '');
  renderCatDrawer();
}
/* Detalle de un producto del catálogo: complementos, alternativas, relacionados y acciones. */
function catDetailHtml(e) {
  const c = state.catalog, lk = Catalog.lk, eff = Catalog.effectiveRels(c);
  const nameOf = sku => { const x = Catalog.find(c, sku); return x ? x.nombre : sku; };
  const kids = Catalog.childrenOf(c, e.sku), pars = Catalog.parentsOf(c, e.sku);
  const manual = (a, b, kind) => (c.relMan || []).find(r => r.kind === kind && ((lk(r.a) === lk(a) && lk(r.b) === lk(b)) || (lk(r.a) === lk(b) && lk(r.b) === lk(a))));
  const relBlock = (kind, label) => {
    const list = (eff.get(lk(e.sku)) || {})[kind] || [];
    const gone = (c.relMan || []).filter(r => r.kind === kind && !r.on && (lk(r.a) === lk(e.sku) || lk(r.b) === lk(e.sku))).map(r => lk(r.a) === lk(e.sku) ? r.b : r.a);
    return `<div><b>${label}:</b> ${list.map(k => `<span class="tag tag--info">${esc(nameOf(k))}${manual(e.sku, k, kind) ? ' (a mano)' : ''} <button type="button" class="linkbtn" data-cat-relx="${esc(e.sku)}|${esc(k)}|${kind}" aria-label="Quitar ${esc(nameOf(k))} de ${label.toLowerCase()}">×</button></span>`).join(' ')}`
      + `${gone.map(k => `<span class="tag tag--quiet">Quitado: ${esc(nameOf(k))} <button type="button" class="linkbtn" data-cat-relundo="${esc(e.sku)}|${esc(k)}|${kind}">Deshacer</button></span>`).join(' ')}`
      + ` <button type="button" class="linkbtn" data-cat-reladd="${esc(e.sku)}|${kind}">Agregar</button></div>`;
  };
  const chip = (p, ch, name) => `<span class="tag tag--info">${esc(name)} <button type="button" class="linkbtn" data-cat-unlink="${esc(p)}|${esc(ch)}" aria-label="Quitar vínculo con ${esc(name)}">×</button></span>`;
  const role = !e.elegible ? 'Principal' : e.padre ? 'Complemento y principal' : 'Complemento posible';
  return `<div class="cat-d"><p class="hint">${esc(role)}${e.exportedAt ? ' · ya cargado a Magento' : ''}</p>`
    + [kids.length ? `<div><b>Complementos:</b> ${kids.map(k => chip(e.sku, k.sku, k.nombre)).join(' ')}</div>` : '', pars.length ? `<div><b>Complemento de:</b> ${pars.map(k => chip(k.sku, e.sku, k.nombre)).join(' ')}</div>` : '', relBlock('upsell', 'Alternativas'), relBlock('related', 'Relacionados')].join('')
    + `<div class="ops"><button type="button" class="btn btn--quiet" data-cat-find="${esc(e.sku)}">Buscar</button>${e.elegible ? `<button type="button" class="btn btn--quiet" data-cat-parent="${esc(e.sku)}" aria-pressed="${!!e.padre}">${e.padre ? 'Quitar de principales' : 'Marcar como principal'}</button>` : ''}<button type="button" class="btn btn--quiet" data-cat-del="${esc(e.sku)}">Quitar</button></div></div>`;
}
function renderCatDrawer() {
  let box = $('#cat-drawer');
  if (!box) { box = document.createElement('aside'); box.id = 'cat-drawer'; box.className = 'lote-drawer'; box.setAttribute('aria-label', 'Detalle del producto del catálogo'); box.hidden = true; document.body.appendChild(box); }
  const e = drawerMode() && state.catDrawer ? Catalog.find(state.catalog, state.catDrawer) : null;
  if (!e) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false; box.classList.toggle('off-view', !!state.offView.catalogo);
  box.innerHTML = `<div class="ld-head"><div><b>${esc(e.sku)}</b><div class="hint">${esc(e.nombre)}</div></div><button type="button" class="btn btn--quiet" data-catclose="1" aria-label="Cerrar el detalle">✕</button></div><div class="ld-body">${catDetailHtml(e)}</div>`;
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-cat-open],[data-catclose],[data-cat-filter],[data-cat-page],[data-cat-indep],[data-cat-inboxall],tr.click[data-sku]');
  if (!t) return;
  if (t.matches('tr.click[data-sku]') && e.target.closest('button,a,input,summary')) return;
  if (t.dataset.catclose !== undefined) { state.catDrawer = ''; return renderCatalog(); }
  if (t.dataset.catFilter) { state.catFilter = t.dataset.catFilter; state.catPage = 0; return renderCatalog(); }
  if (t.dataset.catPage) { state.catPage = Math.max(0, state.catPage + Number(t.dataset.catPage)); return renderCatalog(); }
  if (t.dataset.catInboxall) { state.catInboxAll = !state.catInboxAll; return renderCatalog(); }
  if (t.dataset.catIndep) { Catalog.setComp(state.catalog, t.dataset.catIndep, 'independiente'); saveCatalog(); toast('Marcado como producto que no es complemento.'); return renderCatalog(); }
  const sku = t.dataset.catOpen || t.dataset.sku;
  if (drawerMode()) state.catDrawer = state.catDrawer === sku ? '' : sku;
  else if (state.catOpen.has(sku)) state.catOpen.delete(sku); else state.catOpen.add(sku);
  renderCatalog();
});
document.addEventListener('input', e => {
  const q = e.target.closest && e.target.closest('#cat-q'); if (!q) return;
  const pos = q.selectionStart; state.catQ = q.value; state.catPage = 0; renderCatalog();
  const n = $('#cat-q'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {} }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.catDrawer && !document.querySelector('.cdlg-scrim')) { state.catDrawer = ''; renderCatalog(); } });
/* ---------- Campana: productos ya cargados cuyos vínculos cambiaron y productos nuevos sin cargar ---------- */
const pendingLinks = c => c.entries.filter(x => (x.elegible && Catalog.status(c, x) === 'sin_evaluar') || (Catalog.isParent(x) && Catalog.waitingChildren(c, x).length)).map(x => x.sku);
const bellList = (o, sign) => Catalog.REL_KINDS.filter(k => o[k].length).map(k => `${sign}${o[k].length} ${Catalog.REL_LABEL[k]} (${o[k].map(esc).join(', ')})`).join(' · ');
function renderBell() {
  const pop = $('#bell-pop'), n = $('#bell-n'); if (!pop) return;
  if (Catalog.baseline(state.catalog)) saveCatalog();
  const all = Catalog.alerts(state.catalog), rel = all.filter(x => x.type === 'rel'), nuevo = all.filter(x => x.type === 'nuevo');
  /* El globo cuenta solo lo que pide una acción tuya; los productos nuevos sin cargar viven en su pestaña y no lo encienden. */
  const pend = pendingLinks(state.catalog), act = rel.length + (pend.length ? 1 : 0), total = act + nuevo.length;
  n.textContent = act; n.hidden = !act;
  $('#bell').setAttribute('aria-label', act ? `Notificaciones: ${act} pendientes` : nuevo.length ? `Notificaciones: ${nuevo.length} productos nuevos sin cargar` : 'Notificaciones: ninguna pendiente');
  const li = (a, body, chk) => `<li><label>${chk ? `<input type="checkbox" data-bell-sel="${esc(a.sku)}" checked>` : ''}<span><b>${esc(a.sku)}</b> ${esc(a.name)}<span class="bell-d">${body}</span></span></label> <button type="button" class="linkbtn" data-bell-dismiss="${esc(a.sku)}">Descartar</button></li>`;
  /* Tres pestañas para no mezclar lo que pide acción con los productos nuevos. Solo la lista se desplaza; la página de atrás no se mueve. */
  const tabs = [['rel', 'Vínculos', rel.length], ['pend', 'Complementos', pend.length], ['new', 'Sin cargar', nuevo.length]];
  const first = (tabs.find(t => t[2]) || tabs[0])[0];
  if (!tabs.some(t => t[0] === state.bellTab && t[2])) state.bellTab = first;
  const panes = {
    rel: `<h3>Actualizar vínculos en Magento (${rel.length})</h3><ul>${rel.map(a => li(a, [bellList(a.add, '+'), bellList(a.rem, '−')].filter(Boolean).join(' · '), true)).join('')}</ul>`
      + '<div class="actions"><button type="button" class="btn" id="bell-dl">Descargar CSV de actualización</button></div><p class="hint">Lleva solo el SKU y las columnas de vínculos al día. Quitar un vínculo en Magento se hace a mano: una columna vacía puede no borrarlo. No lo he probado con una importación real.</p>',
    pend: `<h3>Posibles complementos por revisar (${pend.length})</h3><p class="hint">Productos que pueden ser cross sell de otro o que esperan a su producto principal. Tú confirmas cada vínculo.</p><div class="actions"><button type="button" class="btn" id="bell-review">Revisar complementos</button></div>`,
    new: `<h3>Productos nuevos sin cargar (${nuevo.length})</h3><p class="hint">Aún no se exportan. Se cargan con el CSV normal en Exportar.</p><ul>${nuevo.map(a => `<li><b>${esc(a.sku)}</b> ${esc(a.name)}</li>`).join('')}</ul><div class="actions"><button type="button" class="btn btn--quiet" id="bell-dismiss-new">Descartar todos</button></div>`
  };
  pop.innerHTML = !total ? '<p class="hint">No hay notificaciones. Aquí aparecerán los productos que ya cargaste a Magento y recibieron vínculos nuevos, y los productos nuevos que aún no cargas.</p>'
    : `<div class="bell-tabs" role="group" aria-label="Tipo de notificación">${tabs.map(t => `<button type="button" class="bell-tab" data-bell-tab="${t[0]}" aria-pressed="${state.bellTab === t[0]}"${t[2] ? '' : ' disabled'}>${t[1]} <span class="bell-c">${t[2]}</span></button>`).join('')}</div><div class="bell-body">${panes[state.bellTab]}</div>`;
}
$('#bell').addEventListener('click', () => { const pop = $('#bell-pop'); pop.hidden = !pop.hidden; $('#bell').setAttribute('aria-expanded', String(!pop.hidden)); if (!pop.hidden) renderBell(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#bell-pop').hidden) { $('#bell-pop').hidden = true; $('#bell').setAttribute('aria-expanded', 'false'); $('#bell').focus(); } });
document.addEventListener('click', e => { const w = e.target.closest && e.target.closest('.bell-wrap'); if (!w && $('#bell-pop') && !$('#bell-pop').hidden) { $('#bell-pop').hidden = true; $('#bell').setAttribute('aria-expanded', 'false'); } });
$('#bell-pop').addEventListener('click', e => {
  const bt = e.target.closest('[data-bell-tab]');
  if (bt) { state.bellTab = bt.dataset.bellTab; renderBell(); return; }
  const d = e.target.closest('[data-bell-dismiss]');
  if (d) { if (Catalog.dismiss(state.catalog, d.dataset.bellDismiss)) { saveCatalog(); renderBell(); } return; }
  if (e.target.closest('#bell-dismiss-new')) { Catalog.alerts(state.catalog).filter(x => x.type === 'nuevo').forEach(x => Catalog.dismiss(state.catalog, x.sku)); saveCatalog(); renderBell(); return; }
  if (e.target.closest('#bell-review')) { $('#bell-pop').hidden = true; $('#bell').setAttribute('aria-expanded', 'false'); queueLinking(pendingLinks(state.catalog)); return; }
  if (e.target.closest('#bell-dl')) {
    const skus = [...$('#bell-pop').querySelectorAll('[data-bell-sel]:checked')].map(x => x.dataset.bellSel);
    if (!skus.length) { toast('Marca al menos un producto.', 'warn'); return; }
    const ex = Catalog.relUpdateCsv(state.catalog, skus);
    if (!ex.rows.length) { toast('No hay vínculos que cargar.', 'warn'); return; }
    const csv = toSheet([ex.header, ...ex.rows], ',', '\r\n') + '\r\n';
    withBusy(e.target.closest('#bell-dl'), async () => {
      await saveFile('Actualizacion_vinculos_Magento.csv', state.exp.enc === 'utf8' ? csv : encodeCp1252(csv).bytes);
      Catalog.markExported(state.catalog, ex.rows.map(r => r[0]), catalogNow()); saveCatalog(); renderCatalog();
    }, 'descargar el CSV de actualización');
  }
});

document.addEventListener('click', async e => {
  const t = e.target.closest && e.target.closest('[data-cat-find],[data-cat-parent],[data-cat-del],[data-cat-unlink],[data-cat-relx],[data-cat-relundo],[data-cat-reladd],#cat-review'); if (!t) return;
  const c = state.catalog;
  if (t.id === 'cat-review') { queueLinking(pendingLinks(c)); return; }
  if (t.dataset.catFind) { queueLinking([t.dataset.catFind], true); return; }
  if (t.dataset.catParent) { const x = Catalog.find(c, t.dataset.catParent); if (x) { Catalog.setParent(c, x.sku, !x.padre); saveCatalog(); renderCatalog(); } return; }
  if (t.dataset.catUnlink) { const [p, ch] = t.dataset.catUnlink.split('|'); if (Catalog.unlink(c, p, ch)) { state.audit.push(Anomalies.event('complemento_desvinculado', null, { parent: p, child: ch, por: 'manual' })); persist('fichas.audit.v1', state.audit); saveCatalog(); renderCatalog(); toast('Vínculo quitado.'); } return; }
  if (t.dataset.catRelx || t.dataset.catRelundo) {
    const manual = (x, y, k) => (c.relMan || []).find(r => r.kind === k && ((Catalog.lk(r.a) === Catalog.lk(x) && Catalog.lk(r.b) === Catalog.lk(y)) || (Catalog.lk(r.a) === Catalog.lk(y) && Catalog.lk(r.b) === Catalog.lk(x))));
    const [a, b, kind] = (t.dataset.catRelx || t.dataset.catRelundo).split('|');
    if (t.dataset.catRelx) { if (manual(a, b, kind) && manual(a, b, kind).on) Catalog.clearRel(c, a, b, kind); else Catalog.setRel(c, a, b, kind, false, new Date().toISOString()); }
    else Catalog.clearRel(c, a, b, kind);
    saveCatalog(); renderCatalog(); renderBell();
    return;
  }
  if (t.dataset.catReladd) {
    const [a, kind] = t.dataset.catReladd.split('|'), x = Catalog.find(c, a); if (!x) return;
    const lab = kind === 'upsell' ? 'alternativa' : 'producto relacionado';
    const v = await inputDialog({ title: `Agregar ${lab} a «${x.nombre}»`, message: `Escribe el SKU de un producto del catálogo. Queda en los dos productos y se exporta a Magento si el SKU va en el archivo o ya se cargó.`, confirmLabel: 'Agregar', fields: [{ key: 'sku', label: 'SKU', ph: 'SKU del catálogo' }],
      validate: vals => { const y = Catalog.find(c, vals.sku); return !vals.sku ? 'Escribe un SKU.' : !y ? 'Ese SKU no está en el catálogo.' : Catalog.lk(y.sku) === Catalog.lk(a) ? 'Elige otro producto.' : ''; } });
    if (v) { const y = Catalog.find(c, v.sku); Catalog.setRel(c, a, y.sku, kind, true, new Date().toISOString()); saveCatalog(); renderCatalog(); renderBell(); toast(`«${y.nombre}» agregado.`); }
    return;
  }
  if (t.dataset.catDel) {
    const x = Catalog.find(c, t.dataset.catDel); if (!x) return;
    const ok = await confirmDialog({ title: '¿Quitar del catálogo?', message: `Se quitará «${x.nombre}» del catálogo interno y sus vínculos. El producto de Productos no se borra.`, confirmLabel: 'Quitar', danger: true });
    if (ok) { Catalog.remove(c, x.sku); saveCatalog(); renderCatalog(); toast('Quitado del catálogo.'); }
  }
});



/* ---------- Detalle de Productos en un panel lateral ----------
 * En pantallas anchas «Ver» abre un panel a la derecha, sin empujar la lista; en angostas se abre debajo de la fila, como siempre. */
const drawerMode = () => !!(window.matchMedia && window.matchMedia('(min-width:721px)').matches);
function renderLoteDrawer(all) {
  let box = $('#lote-drawer');
  if (!box) { box = document.createElement('aside'); box.id = 'lote-drawer'; box.className = 'lote-drawer'; box.setAttribute('aria-label', 'Detalle del producto'); box.hidden = true; document.body.appendChild(box); }
  const x = drawerMode() && state.loteDrawer ? all.find(y => y.it.id === state.loteDrawer) : null;
  if (!x) { box.hidden = true; box.innerHTML = ''; if (state.loteDrawer && !drawerMode()) state.loteDrawer = ''; return; }
  box.hidden = false; box.classList.toggle('off-view', !!state.offView.lote);
  box.innerHTML = `<div class="ld-head"><div><b>${esc(x.it.sku || 'sin SKU')}</b><div class="hint">${esc(x.e.res.title.title)}</div></div><button type="button" class="btn btn--quiet" data-ldclose="1" aria-label="Cerrar el detalle">✕</button></div><div class="ld-body">${state._detailBody(x)}</div>`;
}
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-ldclose]')) { state.loteDrawer = ''; renderLote(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.loteDrawer && !document.querySelector('.cdlg-scrim')) { state.loteDrawer = ''; renderLote(); } });
document.addEventListener('change', e => { const z = e.target.closest && e.target.closest('#lote-size'); if (z) { state.lotePageSize = Number(z.value) || 25; state.lotePage = 0; renderLote(); } });


/* ---------- Respaldo y compartir ----------
 * Un solo método: un archivo con las partes que elijas. Al cargar se reconoce lo que trae (también los archivos de versiones anteriores)
 * y se elige, parte por parte, unir, reemplazar o no cargar. Unir nunca borra; reemplazar descarga antes un respaldo de lo actual. */
const bkSel = new Set(Backup ? Backup.PARTS : []);
async function bkCounts() {
  const k = { lote: state.lote.length, catalogo: state.catalog.entries.length, clasif: state.clasif.rows.length, categorias: state.cats.length, ajustes: 1, conocimiento: 0 };
  if (Knowledge) { try { k.conocimiento = (await Knowledge.stats()).entities || 0; } catch (_) { /* sin conocimiento disponible */ } }
  return k;
}
let bkTimer = 0;
const scheduleBackup = () => { clearTimeout(bkTimer); bkTimer = setTimeout(renderBackup, 300); };
async function renderBackup() {
  const box = $('#bk-parts'); if (!box || !Backup) return;
  const k = await bkCounts();
  const unit = { lote: ['producto', 'productos'], catalogo: ['producto', 'productos'], conocimiento: ['dato', 'datos'], clasif: ['fila', 'filas'], categorias: ['categoría', 'categorías'], ajustes: ['conjunto', 'conjuntos'] };
  box.innerHTML = Backup.PARTS.map(p => `<label class="check"><input type="checkbox" data-bkpart="${p}"${bkSel.has(p) ? ' checked' : ''}${p === 'conocimiento' && !Knowledge ? ' disabled' : ''}><span><b>${esc(Backup.LABEL[p])}</b> <span class="hint">${esc(Backup.HINT[p])}</span></span><span class="tag tag--info">${pl(k[p], unit[p][0], unit[p][1])}</span></label>`).join('');
  bkSum();
}
function bkSum() {
  const n = $$('#bk-parts input:checked').length;
  $('#bk-sum').textContent = n ? `Se incluirán ${n} de ${Backup.PARTS.length} partes.` : 'Elige al menos una parte.';
  $('#bk-dl').disabled = !n;
}
document.addEventListener('change', e => {
  const c = e.target.closest && e.target.closest('input[data-bkpart]'); if (!c) return;
  c.checked ? bkSel.add(c.dataset.bkpart) : bkSel.delete(c.dataset.bkpart); bkSum();
});

/* ---------- Nube (Supabase) ---------- */
const CLOUD_CFG = 'fichas.cloud.v1', CLOUD_ST = 'fichas.cloud.state.v1';
cloudS = { busy: false, timer: 0, dirtyData: false, applying: false, last: '', err: '', client: null };
const cloudPreset = () => { const c = window.FichasCloudConfig || {}; return Cloud && c.url && c.anonKey && !Cloud.validConfig(c) ? { url: Cloud.cleanUrl(c.url), anonKey: String(c.anonKey).trim() } : null; };
const cloudCfg = () => { const c = store.get(CLOUD_CFG, null) || {}, pre = cloudPreset(); return pre ? { ...c, ...pre } : c; };
const cloudHM = iso => { try { return new Date(iso).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }); } catch (_) { return ''; } };
function cloudClient() {
  const cfg = cloudCfg(); if (!Cloud || !cfg.url || !cfg.anonKey) return null;
  if (!cloudS.client) cloudS.client = Cloud.createClient(cfg, { onSession: ses => { store.set(CLOUD_CFG, { ...cloudCfg(), session: ses || null }); } });
  return cloudS.client;
}
function cloudChanged(k) {
  if (!Cloud || !cloudS || cloudS.applying || !Cloud.SYNC_KEYS.includes(k)) return;
  const cfg = cloudCfg(); if (!cfg.session || cfg.auto === false) return;
  if (k !== 'fichas.lote.v1' && k !== 'fichas.audit.v1') cloudS.dirtyData = true;
  clearTimeout(cloudS.timer); cloudS.timer = setTimeout(() => cloudRun({ auto: true }), 5000);
}
function cloudIO() {
  const same = (a, b) => Cloud.hash(a) === Cloud.hash(b), snap = {};
  const io = {
    getLote: () => { snap.lote = Cloud.hash(state.lote); return state.lote; }, getAudit: () => { snap.audit = Cloud.hash(state.audit); return state.audit; },
    setLote: items => { if (snap.lote !== Cloud.hash(state.lote)) { cloudS.stale = true; return; } if (same(items, state.lote)) return; state.lote = items; persist('fichas.lote.v1', state.lote); catalogSync(state.lote.filter(x => x.sku)); renderLote(); },
    setAudit: ev => { if (snap.audit !== Cloud.hash(state.audit)) { cloudS.stale = true; return; } const next = trimAudit(ev); if (same(next, state.audit)) return; state.audit = next; persist('fichas.audit.v1', state.audit); },
    getData: () => Object.fromEntries(Cloud.DATA_KEYS.map(k => [k, store.get(k, undefined)]).filter(([, v]) => v !== undefined)),
    setData: (k, v) => { store.set(k, v); cloudS.appliedData = (cloudS.appliedData || 0) + 1; }
  };
  if (cloudCfg().syncKey !== false) {
    io.getSecrets = () => ({ cohere: getKey() });
    io.setSecret = (n, v) => { if (n === 'cohere') { setKey(v); const f = $('#ai-key'); if (f) f.value = v; } };
  }
  if (Knowledge) io.knowledge = {
    export: () => Knowledge.exportBackup(),
    import: async stores => { const t = await Knowledge.exportBackup(); const r = await Knowledge.importBackup({ ...t, stores }, { mode: 'merge', keepSettings: true }); if (r && r.ok === false) throw new Error(r.error || 'No se pudo unir el conocimiento.'); }
  };
  return io;
}
function cloudRender() {
  const f = $('#cloud-form'); if (!f) return;
  const cfg = cloudCfg(), on = !!cfg.session;
  const pre = cloudPreset();
  $('#cloud-f-url').hidden = !!pre; $('#cloud-f-key').hidden = !!pre;
  $('#cloud-preset').hidden = !pre; if (pre) $('#cloud-preset').innerHTML = `Proyecto configurado: <code>${esc(pre.url)}</code>. Solo falta tu correo y tu contraseña.`;
  if (!$('#cloud-email').value && cfg.email) $('#cloud-email').value = cfg.email;
  f.hidden = on; $('#cloud-conn').hidden = !on;
  if (!on) { if (!$('#cloud-url').value) $('#cloud-url').value = cfg.url || ''; if (!$('#cloud-key').value) $('#cloud-key').value = cfg.anonKey || ''; }
  else { $('#cloud-who').innerHTML = `Conectado como <strong>${esc(cfg.session.user && cfg.session.user.email || '')}</strong> a <code>${esc(cfg.url)}</code>.`; $('#cloud-auto').checked = cfg.auto !== false; $('#cloud-keysync').checked = cfg.syncKey !== false; }
  const st = $('#cloud-status'); if (!st) return;
  const stt = store.get(CLOUD_ST, {}) || {};
  st.className = cloudS.err ? 'hint cloud-err' : 'hint';
  st.textContent = cloudS.busy ? 'Sincronizando…' : cloudS.err ? cloudS.err : (cloudS.last || (on && stt.lastSync ? `Última sincronización a las ${cloudHM(stt.lastSync)}.` : ''));
  const sync = $('#cloud-sync'); if (sync) sync.disabled = cloudS.busy;
}
function cloudSummary(rep) {
  const bits = [];
  const p = rep.productos, e = rep.eventos, d = rep.datos, k = rep.conocimiento;
  if (p.pushed) bits.push(`subió ${pl(p.pushed, 'producto', 'productos')}`);
  if (p.pulled) bits.push(`bajó ${pl(p.pulled, 'producto', 'productos')}`);
  if (p.removed) bits.push(`quitó ${pl(p.removed, 'producto', 'productos')} borrados en otro equipo`);
  if (p.conflicts) bits.push(`${pl(p.conflicts, 'conflicto resuelto', 'conflictos resueltos')} a favor de lo local`);
  if (e.pushed || e.pulled) bits.push(`trazabilidad: ${e.pushed} subidos, ${e.pulled} bajados`);
  if (d && (d.pushed || d.pulled)) bits.push(`ajustes: ${d.pushed} subidos, ${d.pulled} bajados`);
  if (k && (k.pushed || k.pulled)) bits.push(`conocimiento: ${k.pushed} subidos, ${k.pulled} bajados`);
  if (rep.secretos && rep.secretos.pushed) bits.push('llave de IA subida');
  if (rep.secretos && rep.secretos.pulled) bits.push('llave de IA bajada');
  return bits.length ? `Sincronizado a las ${cloudHM(rep.at)}: ${bits.join('; ')}.` : `Sincronizado a las ${cloudHM(rep.at)}: todo al día.`;
}
async function cloudRun(o) {
  o = o || {}; if (!Cloud || cloudS.busy) return;
  const c = cloudClient(); if (!c) return;
  clearTimeout(cloudS.timer); cloudS.busy = true; cloudS.err = ''; cloudS.appliedData = 0; cloudS.stale = false; cloudRender();
  const full = !o.auto || cloudS.dirtyData; cloudS.dirtyData = false;
  const st = store.get(CLOUD_ST, {}) || {};
  try {
    cloudS.applying = true;
    const rep = await Cloud.syncAll(c, st, cloudIO(), { data: full, knowledge: !o.auto, secrets: full });
    if (cloudS.stale) { cloudS.last = 'Hubo cambios mientras sincronizaba; se repite en un momento.'; cloudS.timer = setTimeout(() => cloudRun({ auto: true }), 1500); return; }
    cloudS.last = cloudSummary(rep);
    if (cloudS.appliedData) { cloudS.last += ' Se actualizaron ajustes: recarga la página para verlos.'; if (!o.auto) setTimeout(() => { try { location.reload(); } catch (_) {} }, 1200); }
    if (!o.auto || rep.productos.pulled || rep.productos.removed) notify(cloudS.last, 'ok');
  } catch (e) {
    cloudS.err = (e && e.message) || 'No se pudo sincronizar.';
    if (e && e.code === 'auth') { store.set(CLOUD_CFG, { ...cloudCfg(), session: null }); cloudS.client = null; }
    if (!o.auto || e.code !== 'network') notify(cloudS.err, 'warn');
  } finally { cloudS.applying = false; if (!cloudS.stale) store.set(CLOUD_ST, st); cloudS.busy = false; cloudRender(); }
}
function cloudBoot() { cloudRender(); const cfg = cloudCfg(); if (Cloud && cfg.session && cfg.auto !== false) cloudRun({ boot: true }); }
const cloudForm = $('#cloud-form');
if (cloudForm) {
  $('#cloud-login').addEventListener('click', async () => {
    if (!Cloud) return;
    const cfg = cloudPreset() || { url: Cloud.cleanUrl($('#cloud-url').value), anonKey: $('#cloud-key').value.trim() };
    const bad = Cloud.validConfig(cfg); if (bad) { cloudS.err = bad; cloudRender(); return; }
    const email = $('#cloud-email').value.trim(), pass = $('#cloud-pass').value;
    if (!email || !pass) { cloudS.err = 'Escribe tu correo y tu contraseña.'; cloudRender(); return; }
    cloudS.err = ''; cloudS.busy = true; cloudRender();
    try {
      cloudS.client = null; store.set(CLOUD_CFG, { ...cfg, email });
      await cloudClient().signIn(email, pass);
      $('#cloud-pass').value = ''; cloudS.busy = false;
      await cloudRun({});
    } catch (er) { cloudS.busy = false; cloudS.err = (er && er.message) || 'No se pudo conectar.'; cloudRender(); }
  });
  cloudForm.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('#cloud-login').click(); } });
  $('#cloud-sync').addEventListener('click', () => cloudRun({}));
  $('#cloud-out').addEventListener('click', () => { if (cloudS.client) cloudS.client.signOut(); store.set(CLOUD_CFG, { ...cloudCfg(), session: null }); cloudS.client = null; cloudS.last = ''; cloudS.err = ''; cloudRender(); notify('Saliste de la nube. Tus datos siguen en este navegador.', 'ok'); });
  $('#cloud-auto').addEventListener('change', e => { store.set(CLOUD_CFG, { ...cloudCfg(), auto: e.target.checked }); });
  $('#cloud-keysync').addEventListener('change', e => { store.set(CLOUD_CFG, { ...cloudCfg(), syncKey: e.target.checked }); notify(e.target.checked ? 'La llave de IA se guardará en la nube al sincronizar.' : 'La llave de IA ya no se sincroniza. Lo que ya está en la nube se queda ahí hasta que lo quites.', 'ok'); });
  $('#cloud-keydel').addEventListener('click', async () => {
    const c = cloudClient(); if (!c) return;
    const ok = await confirmDialog({ title: '¿Quitar la llave de IA de la nube?', message: 'Se quita de Supabase y ya no se baja a otras computadoras. En las que ya la tienen guardada se queda hasta que la borres ahí.', confirmLabel: 'Quitar de la nube' });
    if (!ok) return;
    try { await c.rest('DELETE', 'secretos?nombre=eq.cohere', undefined, 'return=minimal'); const st = store.get(CLOUD_ST, {}) || {}; if (st.secBase) st.secBase.cohere = undefined; store.set(CLOUD_ST, st); store.set(CLOUD_CFG, { ...cloudCfg(), syncKey: false }); cloudRender(); notify('Llave quitada de la nube. La sincronización de la llave quedó apagada.', 'ok'); }
    catch (e) { notify((e && e.message) || 'No se pudo quitar la llave.', 'warn'); }
  });
}

const bkSettings = () => ({ meta: state.meta, keepText: state.keepText, exp: state.exp, mc: state.mc });
async function bkBuild(parts) {
  const out = {};
  if (parts.includes('lote')) out.lote = { items: state.lote, audit: state.audit };
  if (parts.includes('catalogo')) out.catalogo = state.catalog;
  if (parts.includes('clasif')) out.clasif = state.clasif;
  if (parts.includes('categorias')) out.categorias = { items: state.cats };
  if (parts.includes('ajustes')) out.ajustes = bkSettings();
  if (parts.includes('conocimiento') && Knowledge) { try { const kb = await Knowledge.exportBackup(); if (kb && kb.counts && kb.counts.entities) out.conocimiento = kb; } catch (e) { if (window.console) console.error(e); } }
  return Backup.build(out);
}
const bkDate = () => new Date().toISOString().slice(0, 10);
$('#bk-dl').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const parts = $$('#bk-parts input:checked').map(c => c.dataset.bkpart);
  if (!parts.length) { notify('Elige al menos una parte.', 'warn'); return; }
  const file = await bkBuild(parts);
  await saveFile(`respaldo-fichas-${bkDate()}.json`, JSON.stringify(file, null, 1), 'application/json;charset=utf-8');
  $('#bk-status').textContent = `Respaldo descargado: ${Object.keys(file.parts).map(p => Backup.LABEL[p]).join(', ')}.`;
}, 'descargar el respaldo'));
$('#bk-pick').addEventListener('click', () => $('#bk-file').click());
$('#bk-file').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    let data; try { data = JSON.parse(rd.result); } catch (_) { data = null; }
    const d = Backup.detect(data);
    if (!d) { $('#bk-status').textContent = 'Ese archivo no es un respaldo de esta herramienta.'; $('#bk-status').className = 'hint status bad'; return; }
    $('#bk-status').className = 'hint'; $('#bk-status').textContent = '';
    openRestore(d, f.name);
  };
  rd.onerror = () => { $('#bk-status').textContent = 'No se pudo leer el archivo.'; };
  rd.readAsText(f);
});
function openRestore(d, name) {
  const prev = document.activeElement, id = 'bkr' + Math.random().toString(36).slice(2, 7);
  const k = null;
  bkCounts().then(mine => {
    const rows = Backup.PARTS.filter(p => d.parts[p]).map(p => {
      const theirs = Backup.count(p, d.parts[p]);
      const unir = { lote: 'Unir: agregar los que no tengo', catalogo: 'Unir: gana el dato más reciente', conocimiento: 'Unir', clasif: 'Unir: nunca baja una fila verificada', categorias: 'Unir: agregar las que no tengo' }[p];
      const opts = p === 'ajustes' ? [['no', 'No cargar'], ['reemplazar', 'Reemplazar lo mío']] : [['unir', unir], ['reemplazar', 'Reemplazar lo mío'], ['no', 'No cargar']];
      return `<div class="bk-pick"><b>${esc(Backup.LABEL[p])}</b><span class="hint">trae ${theirs}${p === 'ajustes' ? '' : ` · tienes ${mine[p]}`}</span><label class="sr-only" for="${id}-${p}">Qué hacer con ${esc(Backup.LABEL[p])}</label><select id="${id}-${p}" data-bkdo="${p}">${opts.map(o => `<option value="${o[0]}">${esc(o[1])}</option>`).join('')}</select></div>`;
    }).join('');
    const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'bk-dlg';
    scrim.innerHTML = `<div class="cdlg bulk-dlg" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><h3 id="${id}-t">Cargar respaldo</h3><p><b>${esc(name)}</b>${d.createdAt ? ` · creado el ${esc(new Date(d.createdAt).toLocaleDateString())}` : ''}. Contiene:</p>${rows}`
      + `<div class="note note--warn"><p>«Reemplazar» borra lo que tienes de esa parte. Antes de aplicar, la herramienta descarga un respaldo automático de lo actual.</p></div>`
      + `<p class="status bad" id="${id}-e" role="alert"></p><div class="actions"><button type="button" class="btn" data-id="no">Cancelar</button><button type="button" class="btn btn--primary" data-id="yes">Cargar lo elegido</button></div></div>`;
    document.body.appendChild(scrim);
    const close = () => { document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } };
    function onKey(ev) { if (ev.key === 'Escape') { ev.preventDefault(); close(); } }
    document.addEventListener('keydown', onKey, true);
    scrim.addEventListener('click', async ev => {
      const b = ev.target.closest && ev.target.closest('[data-id]'); if (!b) return;
      if (b.dataset.id === 'no') return close();
      const choice = Object.fromEntries([...scrim.querySelectorAll('select[data-bkdo]')].map(s => [s.dataset.bkdo, s.value]));
      if (!Object.values(choice).some(v => v !== 'no')) { scrim.querySelector('[role="alert"]').textContent = 'Elige qué cargar.'; return; }
      b.disabled = true;
      try { const msg = await applyRestore(d, choice); close(); $('#bk-status').textContent = msg; notify(msg, 'ok'); }
      catch (er) { b.disabled = false; if (window.console) console.error(er); scrim.querySelector('[role="alert"]').textContent = UX.friendlyError(er, 'cargar el respaldo').message; }
    });
    const first = scrim.querySelector('select'); if (first) first.focus();
  });
}
async function applyRestore(d, choice) {
  const done = [];
  /* Lo que se va a reemplazar se descarga antes. */
  const rep = Object.keys(choice).filter(p => choice[p] === 'reemplazar' && d.parts[p]);
  if (rep.length) {
    const auto = await bkBuild(rep);
    await saveFile(`respaldo-automatico-antes-de-cargar-${bkDate()}.json`, JSON.stringify(auto, null, 1), 'application/json;charset=utf-8');
  }
  const lote = d.parts.lote;
  if (lote && choice.lote !== 'no') {
    const valid = lote.items.filter(it => it && CATS[it.cat] && it.v && typeof it.v === 'object').map(it => (it.id ? it : { ...it, id: uid() }));
    if (choice.lote === 'reemplazar') {
      state.lote = valid; state.loteOpen.clear(); state.sel.clear(); state.loteDrawer = '';
      if (Array.isArray(lote.audit) && lote.audit.length) state.audit = lote.audit;
      if (state._editingId && !state.lote.some(x => x.id === state._editingId)) { state._editingId = null; state._editingProvenance = null; syncAddButton(); }
      done.push(`productos reemplazados (${valid.length})`);
    } else {
      const r = Backup.mergeLote(state.lote, valid);
      state.lote = r.items; done.push(`productos: ${r.added} agregados, ${r.skipped} ya estaban`);
    }
    state.audit.push(Anomalies.event('respaldo_cargado', null, { parte: 'lote', modo: choice.lote })); state.audit = trimAudit(state.audit);
    persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  }
  if (d.parts.catalogo && choice.catalogo !== 'no') {
    if (choice.catalogo === 'reemplazar') { state.catalog = Catalog.normalize(d.parts.catalogo); done.push('catálogo reemplazado'); }
    else { const r = Catalog.merge(state.catalog, d.parts.catalogo); done.push(`catálogo: ${r.added} nuevos, ${r.updated} actualizados, ${r.links} vínculos`); }
    saveCatalog();
  }
  if (d.parts.clasif && choice.clasif !== 'no') {
    if (choice.clasif === 'reemplazar') { state.clasif = Clasif.normalize(d.parts.clasif); done.push('diccionario ATC reemplazado'); }
    else { const r = Clasif.merge(state.clasif, d.parts.clasif); done.push(`diccionario ATC: ${r.added} nuevas, ${r.updated} actualizadas`); }
    saveClasif(); renderClasif();
  }
  if (d.parts.categorias && choice.categorias !== 'no' && Cat) {
    const inc = (d.parts.categorias.items || []).filter(c => c && c.nombre).map(c => ({ ...c, id: c.id || uid() }));
    if (choice.categorias === 'reemplazar') { state.cats = inc; done.push(`categorías reemplazadas (${inc.length})`); }
    else { const r = Backup.mergeCategorias(state.cats, inc, Cat.key); state.cats = r.items; done.push(`categorías: ${r.added} agregadas, ${r.skipped} ya estaban`); }
    saveCats(); renderCgList(); renderCgOut();
  }
  if (d.parts.ajustes && choice.ajustes === 'reemplazar') { applySettings(d.parts.ajustes); done.push('ajustes reemplazados'); }
  if (d.parts.conocimiento && choice.conocimiento !== 'no' && Knowledge) {
    await Knowledge.init();
    if (choice.conocimiento === 'reemplazar') await Knowledge.reset();
    const kr = await Knowledge.importBackup(d.parts.conocimiento);
    if (!kr.ok) throw new Error(`El conocimiento no se pudo cargar: ${kr.error}`);
    done.push(`conocimiento: ${kr.report.added} nuevos, ${kr.report.updated} actualizados`);
  } else if (state.lote.length && Knowledge && lote && choice.lote !== 'no') { try { await learn(state.lote, { source: 'restore' }); } catch (_) { /* aprender es opcional */ } }
  catalogSync(state.lote.filter(x => x.sku));
  state.kRev++; kLoteSig.clear(); state.ksugById.clear();
  renderCats(); renderForm(); renderOutputs(); renderLote(); renderCatalog(); renderBackup(); if (Knowledge) renderKnowledge();
  try { saveQualitySnapshot('respaldo_cargado'); } catch (_) { /* no interrumpe la carga */ }
  return `Respaldo cargado: ${done.join('; ')}.`;
}
function applySettings(a) {
  if (a.meta && typeof a.meta === 'object') { const d = defMeta(); state.meta = { ...d, ...a.meta, cats: Object.fromEntries(Object.keys(d.cats).map(id => [id, { ...d.cats[id], ...((a.meta.cats || {})[id] || {}) }])) }; migrateMeta(state.meta); saveMeta(); renderMetaCfg(); }
  if (typeof a.keepText === 'string') { state.keepText = a.keepText; store.set('fichas.keep.v1', state.keepText); $('#keep').value = state.keepText; }
  if (a.exp && typeof a.exp === 'object') { state.exp = { ...defExp(), ...a.exp }; saveExp(); $('#exp-ia').checked = !!state.exp.incIA; $('#exp-rel').checked = state.exp.incRel !== false; $('#exp-attr').value = state.exp.attr; $('#exp-enc').value = state.exp.enc; $('#exp-incf').checked = state.exp.incF; $('#exp-excl').checked = state.exp.excL; }
  if (a.mc && typeof a.mc === 'object') { state.mc = { incF: false, incIA: false, fmt: 'txt', ...a.mc }; saveMc(); renderMc(); }
}
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-navto]'); if (t) navTo(t.dataset.navto); });


/* ---------- Categorías de la tienda ----------
 * Una categoría a la vez: se escribe qué incluye, se elige el tipo y se copia cada pieza. Lo guardado forma «Mis categorías». */
const saveCats = () => { store.set('fichas.categorias.v1', state.cats); if (window.FichasCIUI) window.FichasCIUI.render(); };
function cgInit() {
  if (!Cat) return;
  $('#cg-tipo').innerHTML = Object.entries(Cat.TIPOS).map(([k, t]) => `<option value="${k}">${esc(t.label)}</option>`).join('');
  state.cgOpen = !state.cats.length && !drawerMode();
  cgFill(); renderCgList(); renderCgEditor(); renderCgOut();
}
function cgFill() {
  const c = state.cg;
  $('#cg-nombre').value = c.nombre; $('#cg-padre').value = c.padre; { const d = $('#cg-descriptor'); if (d) d.value = c.descriptor || ''; } $('#cg-tipo').value = c.tipo; $('#cg-incluye').value = c.incluye; $('#cg-subs').value = c.subs; { const k = $('#cg-kws'); if (k) k.value = c.kws || ''; }
}
const cgData = () => ({ ...state.cg, tienda: state.meta.tienda });
const cgSig = c => UX.hash(JSON.stringify([c.nombre, c.padre, c.tipo, c.incluye, c.subs, state.meta.tienda]));
/* Avisos que cuentan para el estado: solo los de lo que escribes (lenguaje con promesas, receta). «Qué incluye» es opcional y los textos ya no se generan aquí. */
const CG_SALIDA = ['meta-title', 'meta-desc', 'texto-corto', 'sin-incluye'];
const cgWarns = c => Cat.build({ ...c, tienda: state.meta.tienda }).warnings.filter(w => w.level !== 'info' && !CG_SALIDA.includes(w.code));
/* Estado de una categoría guardada: cargada, cambió después de cargar, con avisos o lista. */
function cgState(c) {
  if (c.cargada) return c.cargadaSig === cgSig(c) ? 'c' : 'x';
  return cgWarns(c).length ? 'w' : 'l';
}
const CG_STATE = { c: ['ok', 'Cargada a Magento'], l: ['info', 'Lista'], w: ['warn', 'Con avisos'], x: ['bad', 'Cambió después de cargar'] };
/* El editor abre a la derecha en pantallas anchas y debajo de la lista en las angostas. */
function renderCgEditor() {
  const box = $('#cg-editor'); if (!box) return;
  box.hidden = !state.cgOpen;
  box.classList.toggle('lote-drawer', drawerMode());
  box.classList.toggle('off-view', !!state.offView.categorias);
  const saved = state.cg.id && state.cats.find(x => x.id === state.cg.id);
  $('#cg-title').textContent = state.cg.nombre.trim() || 'Nueva categoría';
  $('#cg-done').checked = !!(saved && saved.cargada && saved.cargadaSig === cgSig(saved));
}
function cgOpenById(id) {
  const c = state.cats.find(x => x.id === id); if (!c) return false;
  state.cg = { id: c.id, nombre: c.nombre, padre: c.padre || '', descriptor: c.descriptor || '', tipo: c.tipo || 'otro', incluye: c.incluye || '', kws: c.kws || '', subs: c.subs || '' }; state.cgManual = true; state.cgOpen = true; cgFill(); renderCgEditor(); renderCgOut(); renderCgList(); if (!drawerMode()) scrollToEl($('#cg-editor')); return true;
}
function renderCgOut() {
  const box = $('#cg-out'); if (!box || !Cat) return;
  $('#cg-tienda').innerHTML = state.meta.tienda ? `Tienda: <strong>${esc(state.meta.tienda)}</strong>. Se cambia en <button type="button" class="linkbtn" data-setopen="magento">Ajustes</button>.` : 'Escribe el nombre de la tienda en <button type="button" class="linkbtn" data-setopen="magento">Ajustes</button> para que salga en el meta title y la meta description.';
  const o = Cat.build(cgData());
  if (!state.cg.nombre.trim()) { box.innerHTML = '<div class="empty-state"><p><strong>Escribe el nombre de la categoría.</strong></p><p class="hint">Aquí verás las cinco piezas, cada una con su botón para copiar.</p></div>'; return; }
  const k = Cat.key(state.cg), twin = state.cats.filter(c => Cat.key(c) !== k).map(c => ({ c, s: Cat.similarity(Cat.build({ ...c, tienda: state.meta.tienda }).textoLargo, o.textoLargo) })).sort((a, b) => b.s - a.s)[0];
  const warns = o.warnings.filter(w => !CG_SALIDA.includes(w.code));
  const simCI = window.FichasCIUI && window.FichasCIUI.similares && state.cg.id ? window.FichasCIUI.similares(state.cg.id) : [];
  const NOMBRE_TXT = { long: 'descripción larga', short: 'descripción corta', metaDescription: 'meta description' };
  simCI.forEach(x => warns.push({ level: 'warning', msg: `Su ${NOMBRE_TXT[x.texto]} se parece un ${x.s} % a la de «${x.nombre}». Las guías de SEO advierten de contenido repetido entre categorías; reescribe o diferencia esa parte.` }));
  const sinTextosCI = !(window.FichasCIUI && window.FichasCIUI.status && state.cg.id && (window.FichasCIUI.status(state.cg.id) || {}).generados);
  if (sinTextosCI && twin && twin.s >= 0.8) warns.push({ level: 'warning', msg: `Se parece mucho a «${twin.c.nombre}» (${Math.round(twin.s * 100)} %). Las guías de SEO advierten de contenido repetido entre categorías.` });
  const ds = window.FichasCIUI && window.FichasCIUI.dataSummary && state.cg.id ? window.FichasCIUI.dataSummary(state.cg.id) : null;
  const datos = !state.cg.id ? '<p class="hint">Guarda la categoría para cargar su información.</p>' : (ds && ds.filas ? `<ul><li>Search Console: <b>${ds.filas.toLocaleString('es-MX')}</b> filas${ds.desde ? ` del ${esc(ds.desde)} al ${esc(ds.hasta)}` : ''}.</li><li><b>${ds.consultas.toLocaleString('es-MX')}</b> consultas distintas y <b>${ds.paginas.toLocaleString('es-MX')}</b> páginas.</li><li><b>${ds.conMatch.toLocaleString('es-MX')}</b> consultas hacen match con tus productos.</li><li>${!ds.guardado ? '' : ds.guardado.ok === true ? `Guardado en ${esc(ds.guardado.medio)}.` : ds.guardado.ok === null ? 'Guardando…' : '<b>No se pudo guardar</b>: se perderán al recargar la página. Vuelve a cargar el archivo o descarga un respaldo.'}</li></ul>` : '<p class="hint">Sin datos de Search Console: carga el CSV en el primer campo del editor.</p>') + (ds ? `<p class="hint">Palabras clave propias: ${ds.propias} · Subcategorías: ${ds.subcategorias}.</p>` : '');
  const pi = window.FichasCIUI && window.FichasCIUI.pagesInfo && state.cg.id ? window.FichasCIUI.pagesInfo(state.cg.id) : null;
  const opt = (v, t, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`;
  const paginas = pi && pi.paginas.length ? `<details class="cg-pages"${pi.paginas.some(g => g.estado === 'sin') ? ' open' : ''}><summary>Páginas del archivo sin emparejar (${pi.paginas.filter(g => g.estado === 'sin').length})</summary><p class="hint">Estas páginas salen en Search Console pero su URL no dice a qué producto o categoría corresponden. Asígnalas para que salgan como enlace en «Productos más consultados» o «Categorías relacionadas».</p><ul>${pi.paginas.map(g => { const cur = g.estado === 'manual' ? (g.t === 'i' ? 'i' : g.t + ':' + g.n) : ''; return `<li><code>${esc(g.url)}</code> <span class="hint">${Math.round(g.clicks).toLocaleString('es-MX')} clics · ${Math.round(g.impressions).toLocaleString('es-MX')} impresiones</span><br><select data-cgpage="${esc(g.url)}" aria-label="Asignar ${esc(g.url)}">${opt('', 'Sin asignar', cur)}${opt('i', 'Ignorar esta página', cur)}<optgroup label="Es un producto">${pi.productos.map(n => opt('p:' + n, n, cur)).join('')}</optgroup><optgroup label="Es una categoría">${pi.categorias.map(n => opt('c:' + n, n, cur)).join('')}</optgroup></select></li>`; }).join('')}</ul>${pi.total > pi.paginas.length ? `<p class="hint">Se muestran las ${pi.paginas.length} con más clics de ${pi.total}.</p>` : ''}</details>` : '';
  const stc = window.FichasCIUI && window.FichasCIUI.status && state.cg.id ? window.FichasCIUI.status(state.cg.id) : null;
  const estado = datos + paginas + (stc && stc.generados ? `<p>Textos generados: <b>${stc.generados} de ${stc.total}</b> · aprobados: <b>${stc.aprobados}</b>${stc.score == null ? '' : ` · puntuación: <b>${stc.score}/100</b>`}.</p>` : '');
  box.innerHTML = (warns.length ? `<div class="note note--${warns.some(w => w.level === 'error') ? 'warn' : 'info'}"><ul>${warns.map(w => `<li>${esc(w.msg)}</li>`).join('')}</ul></div>` : '<div class="note note--ok"><p>Sin avisos.</p></div>')
    + `<div class="cg-piece cg-ci"><h3>Información cargada</h3><p class="hint">Aquí solo se captura información en crudo. El meta title, la meta description, la descripción corta, la larga y las preguntas frecuentes se arman, revisan, aprueban y copian en Category Intelligence.</p>${estado}<div class="actions"><button type="button" class="btn btn--primary" data-cgci="open"${state.cg.id ? '' : ' disabled'}>Abrir en Category Intelligence</button></div></div>`;
  state._cgOut = o;
}
function renderCgList() {
  const box = $('#cg-list'); if (!box) return;
  const fbox = $('#cg-filters');
  const rows = state.cats.map(c => ({ c, st: cgState(c) }));
  const labels = { todas: 'Todas', w: 'Con avisos', l: 'Listas', c: 'Cargadas a Magento', x: 'Cambiaron' };
  fbox.innerHTML = Object.entries(labels).map(([k, l]) => `<button type="button" class="chip" data-cgfilter="${k}" aria-pressed="${state.cgFilter === k}">${l} (${k === 'todas' ? rows.length : rows.filter(r => r.st === k).length})</button>`).join('');
  if (!state.cats.length) { box.innerHTML = '<p class="hint">Todavía no hay categorías guardadas. Las que guardes aparecen aquí con su estado: con avisos, lista, cargada a Magento o cambiada después de cargar.</p>'; return; }
  const shown = rows.filter(r => state.cgFilter === 'todas' || r.st === state.cgFilter).sort((a, b) => String(a.c.nombre).localeCompare(String(b.c.nombre)));
  if (!shown.length) { box.innerHTML = '<p class="empty-state">Ninguna categoría coincide con este filtro.</p>'; return; }
  box.innerHTML = `<div class="tablewrap"><table class="lote-table lote-table--compact"><thead><tr><th>Categoría</th><th>Tipo</th><th>Estado</th><th>Avisos</th><th></th></tr></thead><tbody>${shown.map(({ c, st }) => {
    const w = cgWarns(c);
    return `<tr class="click${state.cg.id === c.id && state.cgOpen ? ' sel' : ''}" data-cgid="${esc(c.id)}"><td data-label="Categoría">${esc(c.padre ? c.padre + ' › ' : '')}<b>${esc(c.nombre)}</b></td><td data-label="Tipo">${esc((Cat.TIPOS[c.tipo] || Cat.TIPOS.otro).label)}</td><td data-label="Estado"><span class="status status--${CG_STATE[st][0]}"><span class="sdot" aria-hidden="true"></span> ${esc(CG_STATE[st][1])}</span></td><td data-label="Avisos">${w.length ? esc(w[0].msg.length > 60 ? w[0].msg.slice(0, 59) + '…' : w[0].msg) + (w.length > 1 ? ` (+${w.length - 1})` : '') : '—'}</td><td class="ops"><button type="button" class="btn btn--quiet" data-cgopen="${esc(c.id)}">Abrir</button><button type="button" class="btn btn--quiet" data-cgdel="${esc(c.id)}">Quitar</button></td></tr>`;
  }).join('')}</tbody></table></div>`;
}
document.addEventListener('change', e => { const t = e.target; if (t && t.id === 'cg-catalog' && t.files && t.files[0] && window.FichasCIUI && window.FichasCIUI.importCatalogFile) { window.FichasCIUI.importCatalogFile(t.files[0]); t.value = ''; } });
document.addEventListener('input', e => {
  const f = e.target.closest && e.target.closest('#cg-nombre,#cg-padre,#cg-descriptor,#cg-tipo,#cg-incluye,#cg-kws,#cg-subs'); if (!f || !Cat) return;
  const k = { 'cg-nombre': 'nombre', 'cg-padre': 'padre', 'cg-descriptor': 'descriptor', 'cg-tipo': 'tipo', 'cg-incluye': 'incluye', 'cg-kws': 'kws', 'cg-subs': 'subs' }[f.id];
  state.cg[k] = f.value;
  if (k === 'tipo') state.cgManual = true;
  if (k === 'nombre' && !state.cgManual) { state.cg.tipo = Cat.guessTipo(f.value); $('#cg-tipo').value = state.cg.tipo; }
  renderCgOut();
});
function cgSave() {
  const c = state.cg; if (!c.nombre.trim()) { notify('Escribe el nombre de la categoría.', 'warn'); $('#cg-nombre').focus(); return null; }
  const key = Cat.key(c), i = state.cats.findIndex(x => (c.id && x.id === c.id) || Cat.key(x) === key);
  const prev = i >= 0 ? state.cats[i] : null;
  const item = { id: prev ? prev.id : uid(), nombre: c.nombre.trim(), padre: c.padre.trim(), descriptor: (c.descriptor || '').trim(), tipo: c.tipo, incluye: c.incluye, kws: c.kws || '', subs: c.subs, at: new Date().toISOString(), cargada: prev ? prev.cargada || '' : '', cargadaSig: prev ? prev.cargadaSig || '' : '' };
  if (i >= 0) state.cats[i] = item; else state.cats.push(item);
  state.cg.id = item.id; saveCats(); renderCgList(); renderCgEditor(); renderCgOut(); scheduleBackup();
  { const g = $('#cg-gsc'), f = g && g.files && g.files[0]; if (f && window.FichasCIUI && window.FichasCIUI.importFor) { g.value = ''; window.FichasCIUI.importFor(item, f); } }
  notify(prev ? `«${item.nombre}» actualizada.` : `«${item.nombre}» guardada.`, 'ok');
  return item;
}
document.addEventListener('change', e => {
  const sel = e.target.closest && e.target.closest('select[data-cgpage]'); if (!sel || !state.cg.id || !window.FichasCIUI || !window.FichasCIUI.assignPage) return;
  window.FichasCIUI.assignPage(state.cg.id, sel.dataset.cgpage, sel.value); renderCgOut();
});
document.addEventListener('click', async e => {
  const t = e.target.closest && e.target.closest('#cg-save,#cg-new,#cg-close,[data-cgci],[data-cgfilter],[data-cgcopy],[data-cgopen],[data-cgdel],tr[data-cgid]'); if (!t || !Cat) return;
  if (t.matches('tr[data-cgid]') && e.target.closest('button,a,input,summary')) return;
  if (t.dataset.cgci) { if (state.cg.id && window.FichasCIUI && window.FichasCIUI.open) window.FichasCIUI.open(state.cg.id); return; }
  if (t.dataset.cgcopy) { const o = state._cgOut; if (o && o[t.dataset.cgcopy]) await copyText(o[t.dataset.cgcopy], 'Copiado. Pégalo en Magento.'); return; }
  if (t.dataset.cgfilter) { state.cgFilter = t.dataset.cgfilter; renderCgList(); return; }
  if (t.id === 'cg-new') { state.cg = { id: '', nombre: '', padre: '', descriptor: '', tipo: 'otro', incluye: '', kws: '', subs: '' }; state.cgManual = false; state.cgOpen = true; { const g = $('#cg-gsc'); if (g) g.value = ''; } cgFill(); renderCgEditor(); renderCgOut(); renderCgList(); $('#cg-nombre').focus(); return; }
  if (t.id === 'cg-close') { state.cgOpen = false; renderCgEditor(); renderCgList(); return; }
  if (t.id === 'cg-save') { cgSave(); return; }
  const open = t.dataset.cgopen || t.dataset.cgid;
  if (open) { cgOpenById(open); return; }
  if (t.dataset.cgdel) {
    const c = state.cats.find(x => x.id === t.dataset.cgdel); if (!c) return;
    const ok = await confirmDialog({ title: '¿Quitar esta categoría de tu lista?', message: `Se quitará «${c.nombre}» de tu lista. Los textos que ya copiaste a Magento no se tocan.`, confirmLabel: 'Quitar', danger: true });
    if (ok) { state.cats = state.cats.filter(x => x.id !== c.id); if (state.cg.id === c.id) state.cg.id = ''; saveCats(); renderCgList(); renderCgEditor(); renderCgOut(); scheduleBackup(); notify('Quitada de tu lista.', 'ok'); }
  }
});
document.addEventListener('change', e => {
  const c = e.target.closest && e.target.closest('#cg-done'); if (!c || !Cat) return;
  const want = c.checked;
  const item = cgSave(); if (!item) { c.checked = false; return; }
  if (want) { item.cargada = new Date().toISOString(); item.cargadaSig = cgSig(item); } else { item.cargada = ''; item.cargadaSig = ''; }
  saveCats(); renderCgList(); renderCgEditor(); scheduleBackup();
  notify(want ? `«${item.nombre}» marcada como cargada a Magento.` : `«${item.nombre}» ya no está marcada como cargada.`, 'ok');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.cgOpen && drawerMode() && !document.querySelector('.cdlg-scrim') && e.target.closest && e.target.closest('#cg-editor')) { state.cgOpen = false; renderCgEditor(); renderCgList(); } });


document.addEventListener('input', e => {
  const q = e.target.closest && e.target.closest('#lote-q'); if (!q) return;
  const pos = q.selectionStart; state.loteQ = q.value; state.lotePage = 0; renderLote();
  const n = $('#lote-q'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {} }
});
document.addEventListener('change', e => {
  const z = e.target.closest && e.target.closest('#lote-sort'); if (!z) return;
  state.loteSort = z.value; state.lotePage = 0; try { localStorage.setItem('fichas.sort', state.loteSort); } catch (_) {}
  renderLote();
});
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-lqclear]')) { state.loteQ = ''; state.lotePage = 0; renderLote(); const n = $('#lote-q'); if (n) n.focus(); } });


/* Los paneles laterales (detalle de producto, de vínculos y editor de categorías) solo se muestran mientras su sección está a la vista. */
if (typeof IntersectionObserver !== 'undefined') {
  try {
    const map = { lote: ['#lote', 'lote-drawer'], catalogo: ['#catalogo', 'cat-drawer'], categorias: ['#categorias', 'cg-editor'] };
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      const name = en.target.dataset.drawerFor, el = document.getElementById(map[name][1]);
      state.offView[name] = !en.isIntersecting;
      if (el) el.classList.toggle('off-view', !en.isIntersecting);
    }), { threshold: [0, 0.05] });
    Object.entries(map).forEach(([name, [sel]]) => { const el = document.querySelector(sel); if (el) { el.dataset.drawerFor = name; io.observe(el); } });
  } catch (_) { /* sin observador: los paneles se quedan visibles */ }
}


/* ---------- Marcar dónde ya está cargado ---------- */
async function bulkImpl() {
  const marked = state.lote.filter(it => state.sel.has(it.id));
  if (!marked.length) { notify('Marca los productos que ya cargaste.', 'warn'); return; }
  const r = await inputDialog({ title: `Marcar ${pl(marked.length, 'producto', 'productos')}`, message: 'Anota dónde ya está cargado cada SKU, o márcalo como deshabilitado para Magento. Es solo una marca para tu control: no cambia los datos ni la aprobación.', confirmLabel: 'Aplicar', fields: [
    { key: 'donde', label: 'Dónde', options: [['magento', 'Magento'], ['merchant', 'Merchant Center'], ['ambos', 'Magento y Merchant Center'], ['magentoOff', 'Deshabilitado para Magento']] },
    { key: 'accion', label: 'Qué hacer', options: [['marcar', 'Poner la marca'], ['quitar', 'Quitar la marca']] },
    { key: 'fecha', label: 'Fecha', type: 'date', value: todayISO() }],
  validate: v => v.accion === 'marcar' && !/^\d{4}-\d{2}-\d{2}$/.test(v.fecha) ? 'Elige la fecha.' : '' });
  if (!r) return;
  const off = r.donde === 'magentoOff';
  const keys = off ? ['magentoOff'] : r.donde === 'ambos' ? Object.keys(IMPL) : [r.donde];
  marked.forEach(it => { const im = { ...(it.impl || {}) }; keys.forEach(k => { if (r.accion === 'marcar') { im[k] = r.fecha; if (k === 'magento') delete im.magentoOff; if (k === 'magentoOff') delete im.magento; } else delete im[k]; }); if (Object.keys(im).length) it.impl = im; else delete it.impl; });
  persist('fichas.lote.v1', state.lote); state.sel.clear(); renderLote();
  notify(r.accion === 'marcar' ? `${pl(marked.length, 'producto', 'productos')} marcados ${off ? 'como deshabilitados para Magento' : `como cargados en ${keys.map(k => IMPL[k]).join(' y ')}`}.` : `Se quitó la marca a ${pl(marked.length, 'producto', 'productos')}.`, 'ok');
}
document.addEventListener('change', e => {
  const t = e.target; if (!t.closest) return;
  if (t.closest('#lote-fam')) { if (t.value !== 'vista') { state.famView = null; state.loteFam = t.value; } } else if (t.closest('#lote-impl')) state.loteImpl = t.value; else if (t.closest('#lote-from,#exp-from')) state.loteFrom = t.value; else if (t.closest('#lote-to,#exp-to')) state.loteTo = t.value; else return;
  state.lotePage = 0; renderLote();
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-dayset]'); if (!b) return;
  const k = b.dataset.dayset;
  if (k === 'today') { state.loteFrom = state.loteTo = todayISO(); } else { state.loteFrom = state.loteTo = ''; if (k === 'all') state.loteImpl = 'todos'; }
  state.lotePage = 0; renderLote();
});

/* ---------- Aprobar varios productos a la vez ----------
 * Solo se aprueban los marcados que están listos (sin errores ni datos de IA sin confirmar). Los demás se dejan como están y se avisa por qué.
 * La aprobación sigue siendo de cada producto con sus datos de hoy: si cambia, se retira. */
async function bulkApprove() {
  const all = assessLote().all, marked = all.filter(x => state.sel.has(x.it.id));
  if (!marked.length) { notify('Marca los productos que quieres aprobar.', 'warn'); return; }
  const ok = marked.filter(x => x.e.ux.canApprove), skip = marked.filter(x => !x.e.ux.canApprove);
  const by = k => skip.filter(x => UX.bucketOf(x.e) === k).length;
  if (!ok.length) { notify(`Ninguno de los ${marked.length} marcados está listo para aprobarse (${by('bloqueado')} bloqueados, ${by('revisar')} por revisar, ${by('aprobado')} ya aprobados).`, 'warn'); return; }
  const warn = ok.filter(x => UX.summaryCounts(x.e).attention > 0).length;
  const parts = [];
  if (by('bloqueado')) parts.push(`${by('bloqueado')} bloqueado(s)`); if (by('revisar')) parts.push(`${by('revisar')} por revisar`); if (by('aprobado')) parts.push(`${by('aprobado')} ya aprobado(s)`);
  const yes = await confirmDialog({ title: `¿Aprobar ${pl(ok.length, 'producto', 'productos')}?`, message: `Se aprobarán con sus datos de hoy.${warn ? ` ${warn} tienen advertencias que no impiden aprobar (por ejemplo, la imagen faltante).` : ' Ninguno tiene advertencias.'}${parts.length ? ` No se aprobarán ${skip.length}: ${parts.join(', ')}.` : ''} Si cambias un producto aprobado, su aprobación se retira.`, confirmLabel: `Aprobar ${ok.length}` });
  if (!yes) return;
  ok.forEach(x => state.audit.push(Anomalies.event('producto_aprobado', x.it, { itemId: x.it.id, sig: UX.itemSig(x.it), masivo: true })));
  state.audit = trimAudit(state.audit);
  persist('fichas.audit.v1', state.audit);
  state.sel.clear(); renderLote(); renderOutputs();
  notify(`${pl(ok.length, 'producto', 'productos')} aprobados${skip.length ? `; ${skip.length} no se aprobaron` : ''}.`, 'ok');
}

/* ---------- Cambios masivos de Productos ----------
 * Panel de resumen con correcciones sugeridas (Conocimiento y el propio lote) y cambios que elige la persona.
 * Lo regulatorio (vía y receta) nunca se aplica sin que la persona marque producto por producto y confirme. */
function bulkGroups(withDismissed) {
  if (!Bulk) return [];
  const keep = keepSet();
  /* Conocimiento puede haber aprendido una marca o laboratorio en mayúsculas; no se propone gritado lo que la otra regla pide escribir normal (si no, al aplicar vuelve a salir). */
  const fromKnow = Bulk.groupSuggestions(state.lote, state.ksugById, CATS).map(g => {
    if (g.key !== 'marca' && g.key !== 'laboratorio') return g;
    const to = titleCaps(g.to, keep); return to === g.to ? g : { ...g, to, id: `${g.field}|${g.from}|${to}` };
  }).filter(g => g.to !== g.from);
  return Bulk.mergeGroups([...fromKnow, ...Bulk.inferFromLote(state.lote), ...Bulk.inferCaps(state.lote, CATS, t => titleCaps(t, keep))]).filter(g => withDismissed || !state.bulkDismissed.has(g.id));
}
/* ---------- Familias de productos (misma ficha, otra concentración o contenido) ---------- */
const str1 = x => String(x == null ? '' : x).trim();
const famGroups = withDismissed => Fam ? Fam.suggest(state.lote, CATS, { dismissed: withDismissed ? new Set() : state.famDismissed }) : [];
function famPanelHtml() {
  if (!Fam) return '';
  const groups = famGroups(false), nDismissed = famGroups(true).length - groups.length;
  const rows = groups.map(g => `<div class="fix" data-fg="${esc(g.key)}"><span class="tag tag--info">Familia</span><div><b>${esc(g.label)}</b>: ${pl(g.ids.length, 'producto', 'productos')}, ${esc(g.text)}.<div class="hint">${esc(g.skus.filter(Boolean).join(', ') || 'sin SKU')}${g.nuevos < g.ids.length ? ` · ${pl(g.ids.length - g.nuevos, 'ya está', 'ya están')} en una familia` : ''}</div></div><div class="ops"><button type="button" class="btn btn--quiet" data-fam="list" data-fg="${esc(g.key)}">Ver</button><button type="button" class="btn btn--primary" data-fam="confirm" data-fg="${esc(g.key)}">Confirmar familia</button><button type="button" class="btn btn--quiet" data-fam="dismiss" data-fg="${esc(g.key)}">Descartar</button></div></div>`).join('');
  if (!groups.length && !nDismissed) return '';
  return (groups.length ? `<h3>Familias sugeridas (${groups.length})</h3><p class="hint">Productos que son el mismo y solo cambian la concentración o el contenido. Confirmar una familia no cambia los datos ni la exportación: solo los agrupa aquí.</p><div class="fixes">${rows}</div>` : '')
    + (nDismissed ? `<p class="hint">${pl(nDismissed, 'familia descartada', 'familias descartadas')}. <button type="button" class="linkbtn" data-fam="undismiss">Volver a mostrarlas</button></p>` : '');
}
function famSave(action, details) {
  state.audit.push(Anomalies.event(action, null, details || {}));
  state.audit = trimAudit(state.audit);
  persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-fam]'); if (!t || !Fam) return;
  const act = t.dataset.fam, g = t.dataset.fg ? famGroups(false).find(x => x.key === t.dataset.fg) : null;
  if (act === 'filter') { const mem = Fam.members(state.lote, t.dataset.fid); state.famView = { label: `Familia de ${mem.length}`, ids: new Set(mem.map(x => x.id)) }; return renderLote(); }
  if (act === 'list' && g) { state.famView = { label: `Familia sugerida (${g.ids.length})`, ids: new Set(g.ids) }; return renderLote(); }
  if (act === 'confirm' && g) { const id = Fam.confirm(state.lote, g.ids, uid()); famSave('familia_confirmada', { productos: g.ids.length, familia: id, skus: g.skus.filter(Boolean).slice(0, 20) }); notify(`Familia confirmada: ${pl(g.ids.length, 'producto', 'productos')}. No cambia los datos ni la exportación.`, 'ok'); return renderLote(); }
  if (act === 'dismiss' && g) { state.famDismissed.add(g.key); persist('fichas.fam.dismissed.v1', [...state.famDismissed]); return renderLote(); }
  if (act === 'undismiss') { state.famDismissed.clear(); persist('fichas.fam.dismissed.v1', []); return renderLote(); }
  if (act === 'leave') { const it = state.lote.find(x => x.id === t.dataset.id); const n = Fam.leave(state.lote, t.dataset.id); if (n) { famSave('familia_producto_retirado', { itemId: t.dataset.id, sku: it && it.sku || '' }); state.famView = null; notify(n > 1 ? 'Producto sacado. La familia se deshizo porque quedaba uno solo.' : 'Producto sacado de su familia.', 'ok'); renderLote(); } return; }
  if (act === 'dissolve') { const n = Fam.dissolve(state.lote, t.dataset.fid); if (n) { famSave('familia_deshecha', { productos: n }); state.famView = null; notify(`Familia deshecha: ${pl(n, 'producto queda', 'productos quedan')} sin familia.`, 'ok'); renderLote(); } return; }
});

function bulkPanelHtml(all) {
  if (!Bulk || !all.length) return '';
  const n = { bloqueado: 0, revisar: 0, listo: 0, aprobado: 0 };
  all.forEach(x => { const b = UX.bucketOf(x.e); if (b) n[b]++; });
  const falta = all.filter(x => x.e.res.title.missing.length).length;
  const groups = bulkGroups(), nDismissed = bulkGroups(true).length - groups.length;
  const rows = groups.map(g => {
    const def = Bulk.byKey(g.key), k = g.ids.length;
    const what = g.from ? `<b>${pl(k, 'producto', 'productos')}</b> ${k === 1 ? 'tiene' : 'tienen'} <code>${esc(g.from)}</code> → <code>${esc(Bulk.show(def, g.to))}</code>` : `<b>${pl(k, 'producto', 'productos')}</b> sin ${esc(def.label.toLowerCase())} → <code>${esc(Bulk.show(def, g.to))}</code>`;
    const ev = g.evidence && g.evidence.length ? g.evidence.join('. ') + '.' : (g.why || '');
    const reg = g.reg || def.reg;
    return `<div class="fix" data-g="${esc(g.id)}"><span class="tag tag--${reg ? 'warn' : 'info'}">${esc(def.label)}</span><div>${what}<div class="hint">${esc(ev)}${reg ? ' Dato regulatorio: se revisa producto por producto y se confirma.' : ''}</div></div>`
      + `<div class="ops"><button type="button" class="btn btn--quiet" data-bk="list" data-g="${esc(g.id)}">${reg ? `Revisar ${k}` : 'Ver lista'}</button>${reg ? '' : `<button type="button" class="btn btn--primary" data-bk="apply" data-g="${esc(g.id)}">Aplicar a ${k}</button>`}<button type="button" class="btn btn--quiet" data-bk="dismiss" data-g="${esc(g.id)}">Descartar</button></div></div>`;
  }).join('');
  const autoRows = (() => { const m = new Map(); state.kAuto.forEach(c => { const k = `${c.field}|${c.original}|${c.corrected}`; m.set(k, (m.get(k) || { c, n: 0 })); m.get(k).n++; }); return [...m.values()]; })();
  const autoHtml = autoRows.length ? `<details class="plain"><summary>Se corrigieron solas (${state.kAuto.length})</summary><div class="tablewrap"><table class="lote-table"><thead><tr><th scope="col">Campo</th><th scope="col">Antes</th><th scope="col">Después</th><th scope="col">Productos</th></tr></thead><tbody>${autoRows.slice(0, 15).map(r => `<tr><td data-label="Campo">${esc(((Object.values(CATS).map(c => c.fields.find(x => x.key === r.c.field)).find(Boolean)) || { label: r.c.field }).label)}</td><td data-label="Antes"><code>${esc(r.c.original)}</code></td><td data-label="Después"><code>${esc(r.c.corrected)}</code></td><td data-label="Productos">${r.n}</td></tr>`).join('')}</tbody></table></div><p class="hint">Reglas seguras y equivalencias que ya confirmaste. Se pueden revertir desde la pestaña Conocimiento.</p></details>` : '';
  const undo = state.bulkUndo ? `<p class="hint">Último cambio masivo: ${esc(state.bulkUndo.label)}. <button type="button" class="linkbtn" data-bk="undo">Deshacer</button></p>` : '';
  return `<details class="plain bulk-box" open><summary>Resumen de productos y correcciones</summary>`
    + `<p class="mag-line"><strong>${n.bloqueado}</strong> ${n.bloqueado === 1 ? 'bloqueado' : 'bloqueados'} · <strong>${n.revisar}</strong> por revisar · <strong>${n.listo}</strong> ${n.listo === 1 ? 'listo' : 'listos'} para aprobar · <strong>${n.aprobado}</strong> ${n.aprobado === 1 ? 'aprobado' : 'aprobados'} · <strong>${falta}</strong> con datos faltantes</p>`
    + (groups.length ? `<h3>Correcciones sugeridas (${groups.length})</h3><p class="hint">Vienen de Conocimiento y de los demás productos de la lista. Nada se aplica solo: tú eliges.</p><div class="fixes">${rows}</div>` : '<p class="hint">Conocimiento no tiene correcciones sugeridas para estos productos.</p>')
    + (nDismissed ? `<p class="hint">${pl(nDismissed, 'sugerencia descartada', 'sugerencias descartadas')}. <button type="button" class="linkbtn" data-bk="undismiss">Volver a mostrarlas</button></p>` : '')
    + famPanelHtml() + autoHtml + undo + `</details>`;
}
function bulkBarHtml(rows) {
  if (!Bulk || !state.lote.length) return '';
  const k = state.sel.size;
  return `<div class="bk-bar" role="group" aria-label="Cambios masivos"><span id="bk-count" role="status">${pl(k, 'marcado', 'marcados')}</span>`
    + `<button type="button" class="btn btn--quiet" data-bk="selfilt">Marcar los ${rows.length} filtrados</button>`
    + `<button type="button" class="btn btn--quiet" data-bk="clearsel"${k ? '' : ' disabled'}>Quitar marcas</button>`
    + `<button type="button" class="btn" data-bk="change"${k ? '' : ' disabled'}>Cambiar un campo…</button>`
    + `<button type="button" class="btn" data-bk="approve"${k ? '' : ' disabled'}>Aprobar marcados</button>`
    + `<button type="button" class="btn" data-bk="impl"${k ? '' : ' disabled'}>Marcar carga…</button>`
    + `<button type="button" class="btn" data-bk="replace">Buscar y reemplazar…</button><span class="spacer"></span><button type="button" class="btn btn--quiet" data-group="1" aria-pressed="${state.loteGroup}" title="Agrupa la lista por estado de trabajo">Agrupar por estado</button><button type="button" class="btn btn--quiet" data-dens="1" aria-pressed="${state.dens === 'compact'}" title="Cambia entre filas compactas y cómodas">Densidad: ${state.dens === 'compact' ? 'compacta' : 'cómoda'}</button></div>`;
}
const bulkValues = key => {
  const def = Bulk.byKey(key), out = new Set();
  state.lote.forEach(it => { const f = Bulk.targetField(def, it, CATS); const v = f && String((it.v || {})[f] || '').trim(); if (v) out.add(v); });
  return [...out].sort((a, b) => a.localeCompare(b));
};
async function commitBulk(key, ids, value, source) {
  const def = Bulk.byKey(key);
  const olds = new Map();
  state.lote.filter(x => ids.includes(x.id)).forEach(it => { const f = Bulk.targetField(def, it, CATS); if (f) olds.set(it.id, String((it.v || {})[f] || '').trim()); });
  const undo = Bulk.apply(state.lote, ids, key, value, CATS);
  if (!undo.length) return 0;
  const changed = new Set(undo.map(u => u.id));
  state.lote.forEach(it => { if (changed.has(it.id)) it.provenance = Anomalies.provenanceFor(it, it.provenance); });
  state.audit.push(Anomalies.event('cambio_masivo', null, { campo: key, valor: value, productos: undo.length, skus: undo.map(u => (state.lote.find(x => x.id === u.id) || {}).sku || u.id).slice(0, 200), origen: source }));
  state.audit = trimAudit(state.audit);
  persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  state.bulkUndo = { undo, label: `${def.label} → «${Bulk.show(def, value)}» en ${pl(undo.length, 'producto', 'productos')}` };
  try { saveQualitySnapshot('cambio_masivo'); } catch (err) { if (window.console) console.error(err); }
  if (Knowledge) (async () => {
    try {
      await Knowledge.init();
      const seen = new Set();
      for (const u of undo) {
        const it = state.lote.find(x => x.id === u.id); if (!it) continue;
        const from = olds.get(u.id);
        if (def.type && from && !seen.has(from)) { seen.add(from); await Knowledge.recordManualCorrection({ field: u.field, original: from, corrected: value, item: it }); }
      }
      await Knowledge.observeMany(state.lote.filter(x => changed.has(x.id)).slice(0, 300), { source: 'manual', replace: true });
      state.kRev++; kLoteSig.clear(); renderLote();
    } catch (e) { if (window.console) console.error(e); }
  })();
  renderLote();
  return undo.length;
}
function undoBulk() {
  const u = state.bulkUndo; if (!u) return;
  const n = Bulk.undo(state.lote, u.undo);
  const ids = new Set(u.undo.map(x => x.id));
  state.lote.forEach(it => { if (ids.has(it.id)) it.provenance = Anomalies.provenanceFor(it, it.provenance); });
  state.audit.push(Anomalies.event('cambio_masivo_deshecho', null, { productos: n })); state.audit = trimAudit(state.audit);
  persist('fichas.lote.v1', state.lote); persist('fichas.audit.v1', state.audit);
  state.bulkUndo = null; state.kRev++; kLoteSig.clear();
  renderLote(); toast(`Cambio deshecho en ${pl(n, 'producto', 'productos')}.`);
}
function openBulk(o) {
  o = o || {};
  const prev = document.activeElement, id = 'bk' + Math.random().toString(36).slice(2, 7);
  let key = o.key || 'laboratorio', ids = o.ids || [];
  const checked = new Set(o.preChecked === false ? [] : ids);
  const scrim = document.createElement('div'); scrim.className = 'cdlg-scrim'; scrim.id = 'bulk-dlg';
  scrim.innerHTML = `<div class="cdlg bulk-dlg" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><h3 id="${id}-t">${esc(o.title || 'Cambio masivo')}</h3><p>${esc(o.intro || '')}</p>`
    + `<div class="bulk-form"><div class="field"><label for="${id}-k">Campo</label><select id="${id}-k"${o.locked ? ' disabled' : ''}>${Bulk.FIELDS.map(d => `<option value="${d.key}"${d.key === key ? ' selected' : ''}>${esc(d.label)}</option>`).join('')}</select></div>`
    + (o.mode === 'replace' ? `<div class="field"><label for="${id}-f">Valor actual</label><input type="text" id="${id}-f" autocomplete="off" list="${id}-fl"><datalist id="${id}-fl"></datalist></div>` : '')
    + `<div class="field" id="${id}-vb"></div></div><p class="hint" id="${id}-n"></p>`
    + `<div class="tablewrap bulk-prev"><table class="lote-table"><thead><tr><th scope="col"></th><th scope="col">SKU</th><th scope="col">Antes</th><th scope="col">Después</th><th scope="col">Conocimiento</th></tr></thead><tbody id="${id}-b"></tbody></table></div>`
    + `<label class="bulk-reg" id="${id}-r" hidden><input type="checkbox" id="${id}-c"> Revisé estos productos contra su ficha. Es un dato regulatorio.</label>`
    + `<p class="status bad" id="${id}-e" role="alert"></p><div class="actions"><button type="button" class="btn" data-id="no">Cancelar</button><button type="button" class="btn btn--primary" data-id="yes">Aplicar</button></div></div>`;
  document.body.appendChild(scrim);
  const q = sfx => scrim.querySelector(`#${id}-${sfx}`);
  const val = () => { const el = q('v'); return el ? el.value.trim() : ''; };
  const def = () => Bulk.byKey(key);
  const close = () => { document.removeEventListener('keydown', onKey, true); scrim.remove(); if (prev && prev.focus) { try { prev.focus(); } catch (_) {} } };
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
  document.addEventListener('keydown', onKey, true);
  const buildValue = () => {
    const d = def(), box = q('vb'), cur = o.value && key === o.key ? o.value : '';
    box.innerHTML = d.options
      ? `<label for="${id}-v">Nuevo valor</label><select id="${id}-v">${d.options.map(([v, l]) => `<option value="${v}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`
      : `<label for="${id}-v">Nuevo valor</label><input type="text" id="${id}-v" autocomplete="off" list="${id}-vl" value="${esc(cur)}"><datalist id="${id}-vl">${bulkValues(key).map(x => `<option value="${esc(x)}">`).join('')}</datalist>`;
    if (!d.options && d.type && Knowledge) Knowledge.search({ type: d.type, limit: 30 }).then(rows => { const dl = q('vl'); if (dl) dl.innerHTML = [...new Set([...rows.map(r => r.canonicalValue), ...bulkValues(key)])].map(x => `<option value="${esc(x)}">`).join(''); }).catch(() => {});
    box.querySelector('#' + id + '-v').addEventListener('input', refresh); box.querySelector('#' + id + '-v').addEventListener('change', refresh);
  };
  const idsNow = () => {
    if (o.mode !== 'replace') return ids;
    const f = q('f'), from = f ? f.value.trim() : ''; if (!from) return [];
    const d = def(), norm = x => String(x || '').trim().toLowerCase();
    return state.lote.filter(it => { const fld = Bulk.targetField(d, it, CATS); return fld && norm((it.v || {})[fld]) === norm(from); }).map(it => it.id);
  };
  let noteSeq = 0;
  function refresh() {
    ids = idsNow(); const v = val(), d = def();
    const rows = v ? Bulk.preview(state.lote, ids, key, v, CATS) : [];
    const conf = Bulk.conflicts(state.lote, ids, key, v);
    [...checked].forEach(x => { if (!ids.includes(x)) checked.delete(x); });
    if (o.mode === 'replace') ids.forEach(x => checked.add(x));
    q('b').innerHTML = rows.length ? rows.map(r => `<tr><td><input type="checkbox" data-pid="${esc(r.id)}"${checked.has(r.id) && !r.na && !r.same ? ' checked' : ''}${r.na || r.same ? ' disabled' : ''} aria-label="Cambiar ${esc(r.sku || 'producto')}"></td><td data-label="SKU">${esc(r.sku || 'sin SKU')}</td><td data-label="Antes">${esc(Bulk.show(d, r.from))}</td><td data-label="Después">${r.na ? '<span class="hint">no aplica a esta categoría</span>' : r.same ? '<span class="hint">ya lo tiene</span>' : `<b>${esc(Bulk.show(d, r.to))}</b>`}</td><td data-label="Conocimiento">${esc(conf.get(r.id) || '')}</td></tr>`).join('')
      : `<tr><td colspan="5" class="hint">${ids.length || o.mode !== 'replace' ? 'Escribe el nuevo valor para ver el antes y el después.' : 'Escribe el valor actual para encontrar productos.'}</td></tr>`;
    q('r').hidden = !d.reg;
    const my = ++noteSeq;
    if (v && d.type && Knowledge) Knowledge.search({ type: d.type, text: v, limit: 5 }).then(rs => { if (my !== noteSeq) return; const hit = rs[0]; const exact = rs.find(r => String(r.canonicalValue).toLowerCase() === v.toLowerCase()); q('n').textContent = exact ? `Conocimiento: «${exact.canonicalValue}» · ${window.FichasKnowledge.STATUS_LABEL[exact.status]}.` : hit ? `Conocimiento conoce algo parecido: «${hit.canonicalValue}». Verifica que no sea el mismo.` : 'Conocimiento no conoce este valor: se aprenderá como observado.'; }).catch(() => {});
    else q('n').textContent = d.reg ? 'Dato regulatorio: se pide confirmación antes de aplicar.' : '';
  }
  scrim.addEventListener('change', e => { const c = e.target.closest && e.target.closest('input[data-pid]'); if (c) { c.checked ? checked.add(c.dataset.pid) : checked.delete(c.dataset.pid); } });
  q('k').addEventListener('change', () => { key = q('k').value; checked.clear(); buildValue(); refresh(); });
  if (o.mode === 'replace') { q('f').addEventListener('input', refresh); }
  scrim.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-id]'); if (!b) return;
    if (b.dataset.id === 'no') return close();
    const d = def(), v = val(), err = q('e');
    if (!v) { err.textContent = 'Escribe el nuevo valor.'; return; }
    const pick = [...checked].filter(x => ids.includes(x));
    if (!pick.length) { err.textContent = 'Marca al menos un producto.'; return; }
    if (d.reg && !q('c').checked) { err.textContent = 'Confirma que revisaste los productos contra su ficha.'; return; }
    const n = await commitBulk(key, pick, v, o.source || 'manual');
    close();
    toast(n ? `Cambiado en ${pl(n, 'producto', 'productos')}. Puedes deshacerlo desde el resumen de Productos.` : 'No había nada que cambiar.');
  });
  buildValue(); refresh();
  const first = scrim.querySelector(o.mode === 'replace' ? `#${id}-f` : `#${id}-v`); if (first) first.focus();
}
$('#lote-body').addEventListener('toggle', e => { const g = e.target.closest && e.target.closest('details[data-lgroup]'); if (g) state.loteGroupOpen[g.dataset.lgroup] = g.open; }, true);
$('#lote-body').addEventListener('change', e => {
  const c = e.target.closest && e.target.closest('input[data-bksel]'); if (!c) return;
  c.checked ? state.sel.add(c.dataset.bksel) : state.sel.delete(c.dataset.bksel);
  const n = $('#bk-count'); if (n) n.textContent = pl(state.sel.size, 'marcado', 'marcados');
  document.querySelectorAll('#lote-body [data-bk="clearsel"],#lote-body [data-bk="change"],#lote-body [data-bk="approve"],#lote-body [data-bk="impl"]').forEach(b => { b.disabled = !state.sel.size; });
});
$('#lote-body').addEventListener('click', e => {
  const gp = e.target.closest && e.target.closest('[data-group]');
  if (gp) { state.loteGroup = !state.loteGroup; return renderLote(); }
  const dn = e.target.closest && e.target.closest('[data-dens]');
  if (dn) { state.dens = state.dens === 'compact' ? 'comfy' : 'compact'; try { localStorage.setItem('fichas.dens', state.dens); } catch (_) {} return renderLote(); }
  const t = e.target.closest && e.target.closest('[data-bk]'); if (!t || !Bulk) return;
  const act = t.dataset.bk, g = t.dataset.g ? bulkGroups().find(x => x.id === t.dataset.g) : null;
  if (act === 'undo') return undoBulk();
  if (act === 'clearsel') { state.sel.clear(); return renderLote(); }
  if (act === 'selfilt') { const a = assessLote(); visibleRows(a.all).forEach(x => state.sel.add(x.it.id)); return renderLote(); }
  if (act === 'approve') return bulkApprove();
  if (act === 'impl') return bulkImpl();
  if (act === 'change') return openBulk({ ids: [...state.sel], title: 'Cambiar un campo', intro: `Se aplica a los ${pl(state.sel.size, 'producto', 'productos')} marcados. Verás el antes y el después antes de aplicar.` });
  if (act === 'replace') return openBulk({ mode: 'replace', ids: [], title: 'Buscar y reemplazar', intro: 'Cambia un valor exacto en todos los productos.' });
  if (act === 'dismiss' && g) { state.bulkDismissed.add(g.id); persist('fichas.bulk.dismissed.v1', [...state.bulkDismissed]); return renderLote(); }
  if (act === 'undismiss') { state.bulkDismissed.clear(); persist('fichas.bulk.dismissed.v1', []); return renderLote(); }
  if (act === 'list' && g) { const def = Bulk.byKey(g.key); return openBulk({ key: g.key, value: g.to, locked: true, ids: g.ids, preChecked: !def.reg, title: `${def.label}: ${pl(g.ids.length, 'producto', 'productos')}`, intro: (g.evidence && g.evidence.length ? g.evidence.join('. ') + '.' : g.why) || '', source: 'sugerencia' }); }
  if (act === 'apply' && g) { commitBulk(g.key, g.ids, g.to, 'sugerencia').then(n => toast(`Aplicado a ${pl(n, 'producto', 'productos')}. Puedes deshacerlo desde el resumen de Productos.`)); }
});

/* Inicio */
// Todos los botones de esta SPA son acciones explícitas; evita comportamientos de submit
// inesperados al abrir el HTML en navegadores móviles o WebViews.
document.querySelectorAll('button:not([type])').forEach(b => { b.type = 'button'; });
renderConnectorCategories(); renderConnectorSource();
$('#exp-ia').checked = !!state.exp.incIA; $('#exp-rel').checked = state.exp.incRel !== false; $('#exp-attr').value = state.exp.attr; $('#exp-enc').value = state.exp.enc; $('#exp-incf').checked = state.exp.incF; $('#exp-excl').checked = state.exp.excL;
renderMetaCfg();
cgInit();
if (window.FichasCIUI) window.FichasCIUI.init({ getCats: () => state.cats, getItems: () => state.lote, getTienda: () => state.meta.tienda, notify, openCategory: cgOpenById, refreshEditor: () => renderCgOut() });
resetTracking(); connectorStatus('No hay conexiones configuradas. Elige una fuente, completa los datos y pulsa «Probar» para empezar.'); catalogSync(state.lote.filter(x => x.sku)); renderClasif(); renderCats(); renderForm(); renderOutputs(); renderLote(); renderBulk(); renderAiSuggest(); renderAsst(); renderCalls(); renderPhotos(); renderImgReview(); renderBrandLogo(); setTab('titulo'); renderPersistenceStatus(); void hydratePersistentState().then(() => cloudBoot());
})();
