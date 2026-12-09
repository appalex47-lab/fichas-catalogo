/*
 * Category Intelligence: interfaz. Un panel dentro de «Categorías de la tienda» con pantalla principal y espacio de trabajo por categoría.
 * Toda la lógica vive en ci.js; aquí solo se pinta y se guarda. Los datos se quedan en este navegador (fichas.ci.v1) y se pueden respaldar a un archivo.
 */
(function (root) {
'use strict';
const CI = root.FichasCI; if (!CI) return;
const KEY = 'fichas.ci.v1', KEYCAT = 'fichas.ci.catalog.v1';
const esc = CI.esc, SD = CI.SIN_DATOS;
let host = null, st = CI.empty(), csv = [], ui = { sel: '', vista: 'guiada', paso: 'datos', tab: 'resumen', scope: 'cat', gran: 'dia', from: '', to: '', cFrom: '', cTo: '' };
const rd = (k, d) => { try { const x = localStorage.getItem(k); return x ? JSON.parse(x) : d; } catch (e) { return d; } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const $ = (s, r) => (r || host).querySelector(s);
const note = (m, t) => host.__api && host.__api.notify && host.__api.notify(m, t);
let perfDirty = false, perfLoaded = true;
const KEYPERF = 'fichas.ci.perf.v1', perfState = {};
/* Los datos de rendimiento son miles de filas: van en IndexedDB (cientos de MB) y en forma compacta; localStorage (≈5 MB) solo si no hay IndexedDB. */
const COLS = ['query', 'page', 'clicks', 'impressions', 'ctr', 'position', 'sessions', 'date'];
const packPerf = rows => ({ v: 2, c: COLS, r: rows.map(r => COLS.map(k => r[k] == null ? null : r[k])) });
const unpackPerf = (p, id) => Array.isArray(p) ? p : (p && Array.isArray(p.r) ? p.r.map(a => { const o = { catId: id }; COLS.forEach((k, i) => { o[k] = a[i]; }); return o; }) : []);
const Store = root.FichasCIStore || { available: () => false };
const hasIdb = () => Store.available();
const refreshEditor = () => { if (host && host.__api && host.__api.refreshEditor) host.__api.refreshEditor(); };
async function persistPerf() {
  const ids = Object.keys(st.cats), con = ids.filter(id => st.cats[id].perf.length);
  con.forEach(id => { perfState[id] = { ok: null, medio: '' }; });
  if (hasIdb()) {
    try {
      await Store.write(Object.fromEntries(con.map(id => [id, packPerf(st.cats[id].perf)])), perfLoaded ? ids.filter(id => !st.cats[id].perf.length) : []);
      con.forEach(id => { perfState[id] = { ok: true, medio: 'este navegador (IndexedDB)' }; }); try { localStorage.removeItem(KEYPERF); } catch (e) { /* nada */ }
      return refreshEditor();
    } catch (e) { /* si IndexedDB falla se intenta localStorage */ }
  }
  const ok = wr(KEYPERF, Object.fromEntries(con.map(id => [id, packPerf(st.cats[id].perf)])));
  con.forEach(id => { perfState[id] = { ok, medio: ok ? 'este navegador (localStorage)' : '' }; });
  if (!ok) note('Los datos de rendimiento no caben en el almacenamiento del navegador: se usarán mientras la página siga abierta. Vuelve a cargar el archivo después de recargar.', 'warn');
  refreshEditor();
}
const save = () => {
  const light = { ...st, cats: Object.fromEntries(Object.entries(st.cats).map(([id, r]) => [id, { ...r, perf: [] }])) };
  if (perfDirty) { perfDirty = false; persistPerf(); }
  if (!wr(KEY, light)) note('No se pudo guardar Category Intelligence: el almacenamiento del navegador está lleno. Descarga un respaldo.', 'warn'); };
const cats = () => [...(host.__api.getCats() || []), ...st.extraCats];
const catOf = id => cats().find(c => c.id === id);
const tienda = () => (host.__api.getTienda && host.__api.getTienda()) || '';
const ctxFor = c => ({ items: host.__api.getItems(), csv, ref: st.ref, otherCats: cats(), state: st });
const otherTexts = id => cats().filter(o => o.id !== id && st.cats[o.id]).map(o => { const r = st.cats[o.id], t = {}; ['long', 'short', 'metaDescription'].forEach(k => { const cur = CI.current(r, 'cat', k); if (cur) t[k] = cur.value; }); return { id: o.id, nombre: o.nombre, textos: t }; });
const analysis = c => CI.analyze(c, CI.get(st, c.id), ctxFor(c));
const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' })); a.download = name; a.rel = 'noopener'; a.target = '_blank'; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const ts = () => new Date().toISOString();
const readText = f => f.text ? f.text() : new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(r.error); r.readAsText(f); });
const badge = (t, k) => `<span class="tag tag--${k || 'info'}">${esc(t)}</span>`;
const TABS = [['resumen', 'Resumen'], ['analisis', 'Análisis del catálogo'], ['productos', 'Productos y marcas'], ['arquitectura', 'Arquitectura'], ['seo', 'Estrategia SEO'], ['contenidos', 'Contenidos'], ['auditoria', 'Auditoría'], ['rendimiento', 'Rendimiento']];
const ESTADO_PUB = { pendiente: 'Pendiente de publicar', cargada: 'Cargada a Magento', publicada: 'Publicada' };

/* ---------- Pantalla principal ---------- */
function home() {
  const d = CI.dashboard(cats(), st), n = (k, l) => `<div class="stat"><b>${k}</b><span>${l}</span></div>`;
  const rows = d.rows.map(r => `<tr data-ciopen="${esc(r.id)}" class="click"><td data-label="Categoría">${esc(r.padre ? r.padre + ' › ' : '')}<b>${esc(r.nombre)}</b></td><td data-label="Estado">${esc(r.estado)}</td><td data-label="Puntuación">${r.score == null ? '—' : r.score + '/100'}</td><td data-label="Prioridad">${r.prioridad ? `<b>${r.prioridad}</b> · ${r.enJuego.toLocaleString('es-MX')} impresiones en juego` : '—'}</td><td data-label="Oportunidades">${r.oportunidades || '—'}</td><td><button type="button" class="btn btn--quiet" data-ciopen="${esc(r.id)}">Abrir</button></td></tr>`).join('');
  return `<div class="ci-stats">${n(d.analizadas, 'analizadas')}${n(d.pendientes, 'pendientes')}${n(d.conErrores, 'con errores')}${n(d.listas, 'listas para revisión')}${n(d.publicadas, 'publicadas')}${n(d.oportunidades, 'oportunidades SEO')}</div>
  <div class="actions"><button type="button" class="btn btn--quiet" data-ci="backup">Respaldar Category Intelligence</button><label class="btn btn--quiet" for="ci-restore">Restaurar respaldo</label><input type="file" id="ci-restore" accept=".json,application/json" hidden></div>
  <p class="hint">${csv.length ? `Catálogo de la tienda importado: ${csv.length} productos.` : 'Aún no hay catálogo de la tienda importado: la herramienta usa los productos que ya guardaste en Productos. Esta herramienta no puede entrar a la tienda por su cuenta; exporta el catálogo en CSV (sku, nombre, marca, principio activo, categoría, url, disponible) e impórtalo con el botón «Importar catálogo de la tienda» de la sección Categorías.'}</p>
  ${rows ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Categoría</th><th>Estado</th><th>Puntuación</th><th>Prioridad</th><th>Oportunidades</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="empty-state">Guarda una categoría arriba para empezar.</p>'}`;
}

/* ---------- Espacio de trabajo ---------- */
const list = a => a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="hint">Nada por mostrar.</p>';
const prog = (c, rec, an) => { const steps = [['Analizar', an.products.length > 0], ['Arquitectura', rec.arch.length > 0], ['Estrategia SEO', rec.kws.length > 0], ['Contenidos', Object.keys(rec.deliverables).length > 0], ['Auditoría', !!rec.audit]]; return `<ol class="ci-steps">${steps.map(([l, ok]) => `<li class="${ok ? 'done' : ''}">${ok ? '✓ ' : ''}${l}</li>`).join('')}</ol>`; };
function tabResumen(c, rec, an) {
  const a = rec.audit;
  return `${prog(c, rec, an)}<p><b>${an.products.length}</b> productos · <b>${an.marcas.length}</b> marcas · <b>${an.principios.length}</b> principios activos · <b>${rec.arch.length}</b> subcategorías.</p>
  <div class="actions"><button type="button" class="btn btn--primary" data-ci="run">Analizar y generar todo</button><button type="button" class="btn" data-ci="audit">Auditar</button></div>
  ${a ? `<p><b>Puntuación: ${a.score}/100</b> · ${a.criticos.length} errores críticos · ${a.avisos.length} advertencias</p>` : '<p class="hint">Todavía no se ha auditado.</p>'}
  <label class="hint" for="ci-pub">Estado de publicación (lo registras tú; la herramienta no se conecta a Magento)</label><select id="ci-pub" data-ciset="pub">${Object.entries(ESTADO_PUB).map(([k, l]) => `<option value="${k}"${rec.publish.estado === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
  <div class="actions"><button type="button" class="btn btn--quiet" data-ci="exp-json">Exportar categoría (JSON)</button><button type="button" class="btn btn--quiet" data-ci="exp-all">Exportar todas (JSON)</button></div>`;
}
function tabAnalisis(c, rec, an) {
  const d = an.disponibilidad;
  return `<h3>Disponibilidad</h3>${list([`Confirmados como disponibles: ${d.disponible}`, `En la herramienta, sin confirmar en tienda: ${d.enHerramienta}`, `Sin confirmar (referencia del encargo u otra fuente): ${d.noConfirmada}`, `Descontinuados: ${d.descontinuado}`])}
  <h3>Problemas detectados</h3>${list(an.problemas.map(p => `${badge(p.nivel === 'critico' ? 'confirmado' : 'posible', p.nivel === 'critico' ? 'bad' : 'warn')} ${esc(p.msg)}`))}
  <h3>Relevancia comercial</h3><p class="hint">${esc(an.relevancia.nota || 'Ordenado con datos de ventas propios.')}</p>${an.relevancia.hayVentas ? list(an.relevancia.ventasReales.map(p => esc(p.nombre) + ' — ventas reales: ' + p.ventas)) : list(an.relevancia.porPrincipioActivo.slice(0, 12).map(p => esc(p.nombre) + ' — ' + esc(p.criterio)))}
  <h3>Productos compartidos con otras categorías</h3>${list(an.compartidos.map(x => esc(x.producto) + ' ↔ ' + esc(x.con)))}`;
}
function assignBox(c, rec, an) {
  const items = (host.__api.getItems() || []), inCat = new Set(an.products.filter(p => p.fuente === 'lote').map(p => p.ref));
  if (!items.length) return '<p class="hint">Todavía no hay productos guardados en Productos para asignar.</p>';
  const rows = items.map(it => { const v = it.v || {}, ref = (String(it.sku || '').trim()) || 'id:' + it.id; return `<label class="check"><input type="checkbox" data-ciassign="${esc(ref)}"${inCat.has(ref) ? ' checked' : ''}><span>${esc(it.sku || 'sin SKU')} · ${esc([v.marca, v.principio, v.concentracion].filter(Boolean).join(' ') || '—')} <span class="hint">(categoría en la ficha: ${esc(v.categoria || 'sin categoría')})</span></span></label>`; }).join('');
  return `<details${inCat.size ? '' : ' open'}><summary>Asignar productos de la herramienta (${inCat.size} de ${items.length})</summary><p class="hint">Marca los productos que pertenecen a esta categoría. Entran solos los que tienen el mismo nombre en su campo «Categoría»; aquí puedes agregar los que no y quitar los que no corresponden. No cambia la ficha del producto.</p>${rows}</details>`;
}
function tabProductos(c, rec, an) {
  const rows = an.products.map(p => `<tr><td data-label="Marca">${esc(p.marca || '—')}</td><td data-label="Producto">${esc(p.nombre)}</td><td data-label="Principio activo">${esc(p.principio || '—')}</td><td data-label="Fuente">${esc(p.fuente)}</td><td data-label="Disponibilidad">${esc(p.disponibilidad)}</td></tr>`).join('');
  const rel = an.relaciones.map(r => `<tr><td data-label="Marca">${esc(r.marca)}</td><td data-label="Principio activo">${esc(r.principios.join(', ') || 'Por verificar')}</td><td data-label="Verificación">${r.verificado ? badge('del catálogo', 'ok') : badge('referencia del encargo, sin verificar', 'warn')}${r.conflicto ? ' ' + badge('conflicto', 'bad') : ''}</td></tr>`).join('');
  return `${assignBox(c, rec, an)}<h3>Productos</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>Marca</th><th>Producto</th><th>Principio activo</th><th>Fuente</th><th>Disponibilidad</th></tr></thead><tbody>${rows || '<tr><td colspan="5">Sin productos.</td></tr>'}</tbody></table></div>
  <h3>Marca → principio activo</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>Marca</th><th>Principio activo</th><th>Verificación</th></tr></thead><tbody>${rel}</tbody></table></div>
  <div class="actions"><button type="button" class="btn btn--quiet" data-ci="exp-prod">Exportar productos y marcas (CSV)</button></div>`;
}
function tabArquitectura(c, rec, an) {
  const subs = rec.arch.map(x => `<li><b>${esc(x.nombre)}</b> <span class="hint">${esc(CI.verifiedUrl(x) || 'sin URL')}</span></li>`).join('');
  return `<p class="hint">Las subcategorías se escriben en el editor de la categoría, en el campo «Subcategorías» (una por línea: nombre | URL). Aquí se reflejan y salen como enlaces en la descripción larga; sin URL, como texto.</p>
  <div class="actions"><button type="button" class="btn btn--primary" data-ci="edit-cat">Editar subcategorías en el editor de la categoría</button><button type="button" class="btn btn--quiet" data-ci="exp-arch">Exportar subcategorías (CSV)</button></div>
  <h3>Subcategorías (${rec.arch.length})</h3>${subs ? `<ul>${subs}</ul>` : '<p class="hint">Aún no hay subcategorías.</p>'}`;
}
function tabSeo(c, rec, an) {
  const b = CI.buildBrief(c, rec, an);
  const MAXK = 100, rows = rec.kws.slice().sort((a, b) => (b.impresiones || 0) - (a.impresiones || 0)).slice(0, MAXK).map(k => `<tr><td data-label="Término">${esc(k.term)}</td><td data-label="Intención">${esc(k.intencion)}</td><td data-label="Fuente">${esc(k.fuente)}</td><td data-label="Impresiones">${k.impresiones == null ? SD : k.impresiones}</td><td data-label="Clics">${k.clics == null ? SD : k.clics}</td><td data-label="Posición">${k.posicion == null ? SD : k.posicion}</td><td data-label="Confianza">${esc(k.confianza)}</td></tr>`).join('');
  return `<div class="field"><label for="ci-kw-main">Palabra clave principal</label><input type="text" id="ci-kw-main" data-ciset="kw-main" value="${esc(b.principal)}"></div><p class="hint">${esc(b.nota || 'Tomada de datos reales de búsqueda.')}</p>
  <div class="field"><label for="ci-kw-sec">Palabras clave secundarias (una por línea)</label><textarea id="ci-kw-sec" rows="4" data-ciset="kw-sec">${esc(b.secundarias.join('\n'))}</textarea></div>
  <div class="actions"><button type="button" class="btn btn--primary" data-ci="kws">Generar palabras candidatas</button><button type="button" class="btn btn--quiet" data-ci="exp-kws">Exportar palabras (CSV)</button></div>
  <h3>Por intención</h3>${list(Object.entries(b.porIntencion).map(([k, v]) => `<b>${esc(k)}</b>: ${esc(v.slice(0, 8).join(', '))}`))}
  <h3>Palabras (${rec.kws.length})</h3>${rec.kws.length > MAXK ? `<p class="hint">Se muestran las ${MAXK} con más impresiones; el resto se conserva y entra a la exportación.</p>` : ''}<p class="hint">Las generadas por reglas son ideas a validar: no traen volumen, posición ni tendencia. No se consultó Google Trends, Keyword Planner ni competidores.</p>
  <div class="table-wrap"><table class="tbl"><thead><tr><th>Término</th><th>Intención</th><th>Fuente</th><th>Impresiones</th><th>Clics</th><th>Posición</th><th>Confianza</th></tr></thead><tbody>${rows || '<tr><td colspan="7">Sin palabras.</td></tr>'}</tbody></table></div>
  <h3>Competencia</h3><p class="hint">Sin datos disponibles: esta herramienta no puede consultar sitios competidores ni resultados de Google desde el navegador. Cuando exista un servicio autorizado, se conecta por el adaptador de fuentes (ver documentación). No se simula ninguna consulta.</p>`;
}
const scopes = (c, rec) => [['cat', c.nombre + ' (categoría)'], ...rec.arch.filter(s => s.estado !== 'rechazada').map(s => [s.id, s.nombre])];
function deliv(c, rec, kind) {
  const cur = CI.current(rec, ui.scope, kind), d = rec.deliverables[(ui.scope || 'cat') + ':' + kind], vs = d ? d.versions : [];
  const val = cur ? (kind === 'faq' ? cur.value.map(f => `${f.q}\n${f.a}`).join('\n\n') : cur.value) : '';
  const len = (kind === 'metaTitle' || kind === 'metaDescription') && cur ? `<span class="hint ${cur.value.length > CI.LIM[kind] ? 'bad' : ''}"> ${cur.value.length}/${CI.LIM[kind]} caracteres</span>` : '';
  const hist = vs.slice().reverse().map(v => `<li>v${v.id} · ${esc(v.estado)} · ${esc(v.ts.slice(0, 16).replace('T', ' '))} · ${esc(v.origen)}${v.por ? ' · ' + esc(v.por) : ''} <button type="button" class="linkbtn" data-ci="ver" data-k="${kind}" data-v="${v.id}">Comparar con la actual</button> <button type="button" class="linkbtn" data-ci="restaurar" data-k="${kind}" data-v="${v.id}">Restaurar</button></li>`).join('');
  return `<div class="ci-deliv"><h3>${CI.DELIV_LABEL[kind]}${cur ? ' ' + badge(cur.estado === 'aprobada' ? 'aprobada' : 'pendiente', cur.estado === 'aprobada' ? 'ok' : 'warn') : ''}${len}</h3>
  ${kind === 'faq' && cur ? `<div class="hint">${cur.value.map(f => `${esc(f.q)} — fuente: ${esc(f.fuente)}`).join('<br>')}</div>` : ''}
  <label class="hint" for="ci-ed-${kind}">Editar ${CI.DELIV_LABEL[kind].toLowerCase()}${kind === 'faq' ? ' (pregunta, línea siguiente respuesta, línea en blanco entre preguntas)' : ''}</label>
  <textarea id="ci-ed-${kind}" rows="${kind === 'long' ? 10 : kind === 'faq' ? 8 : 3}" data-cied="${kind}">${esc(val)}</textarea>
  <div class="actions"><button type="button" class="btn" data-ci="gen" data-k="${kind}">${cur ? 'Regenerar' : 'Generar'}</button><button type="button" class="btn btn--primary" data-ci="savev" data-k="${kind}">Guardar versión</button><button type="button" class="btn btn--quiet" data-ci="approve" data-k="${kind}"${cur ? '' : ' disabled'}>Aprobar</button><button type="button" class="btn btn--quiet" data-ci="copy" data-k="${kind}"${cur ? '' : ' disabled'}>Copiar</button></div>
  ${hist ? `<details><summary>Historial (${vs.length})</summary><ul>${hist}</ul></details>` : ''}<div id="ci-diff-${kind}" class="hint" aria-live="polite"></div></div>`;
}
function tabContenidos(c, rec) {
  return `<div class="field"><label for="ci-scope">Ámbito</label><select id="ci-scope" data-ciset="scope">${scopes(c, rec).map(([v, l]) => `<option value="${esc(v)}"${ui.scope === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></div>
  <div class="actions"><button type="button" class="btn btn--quiet" data-ci="exp-del">Exportar aprobados (CSV)</button><button type="button" class="btn btn--quiet" data-ci="exp-del-all">Exportar con propuestas pendientes (CSV)</button></div>
  <p class="hint">Cada entregable se genera, edita y aprueba por separado. La exportación solo incluye lo aprobado, salvo que pidas las propuestas pendientes.</p>${CI.DELIV.map(k => deliv(c, rec, k)).join('')}`;
}
function tabAuditoria(c, rec) {
  const a = rec.audit; if (!a) return '<div class="actions"><button type="button" class="btn btn--primary" data-ci="audit">Auditar</button></div><p class="hint">Aún no se ha auditado. Genera los contenidos y audita.</p>';
  const dims = Object.entries(a.dims).map(([k, d]) => `<tr><td data-label="Dimensión">${esc(CI.DIM_LABEL[k])}</td><td data-label="Puntos">${d.puntos} / ${d.max}</td></tr>`).join('');
  return `<div class="actions"><button type="button" class="btn btn--primary" data-ci="audit">Repetir auditoría</button><button type="button" class="btn btn--quiet" data-ci="exp-audit">Exportar auditoría (JSON)</button></div>
  <p><b>Puntuación: ${a.score}/100</b> <span class="hint">(${esc(a.ts.slice(0, 16).replace('T', ' '))}) · Sale de comprobaciones reales; con errores críticos no pasa de 69 y con advertencias no llega a 100.</span></p>
  <div class="table-wrap"><table class="tbl"><thead><tr><th>Dimensión</th><th>Puntos</th></tr></thead><tbody>${dims}</tbody></table></div>
  <h3>Errores críticos (${a.criticos.length})</h3>${list(a.criticos.map(x => esc(x.msg) + (x.evidencia ? ` <span class="hint">Evidencia: ${esc(x.evidencia)}</span>` : '')))}
  <h3>Advertencias (${a.avisos.length})</h3>${list(a.avisos.map(x => `${badge(x.confirmado ? 'confirmado' : 'posible', x.confirmado ? 'bad' : 'warn')} ${esc(x.msg)}${x.evidencia ? ` <span class="hint">Evidencia: ${esc(x.evidencia)}</span>` : ''}`))}
  <h3>Comprobaciones superadas (${a.ok.length})</h3><p class="hint">${esc(a.ok.join(', '))}</p>`;
}
function tabRendimiento(c, rec) {
  const p = CI.performance(c, rec, { from: ui.from, to: ui.to, gran: ui.gran, compareFrom: ui.cFrom, compareTo: ui.cTo, dupName: cats().some(o => o.id !== c.id && CI.fold(o.nombre) === CI.fold(c.nombre)) });
  const ctl = `<div class="actions"><button type="button" class="btn btn--quiet" data-ci="edit-cat">Cargar o cambiar el archivo en el editor de la categoría</button></div>
  <div class="lote-search"><label class="hint" for="ci-from">Desde</label><input type="date" id="ci-from" data-ciset="from" value="${esc(ui.from)}"><label class="hint" for="ci-to">Hasta</label><input type="date" id="ci-to" data-ciset="to" value="${esc(ui.to)}"><label class="hint" for="ci-gran">Por</label><select id="ci-gran" data-ciset="gran">${[['dia', 'Día'], ['semana', 'Semana'], ['mes', 'Mes']].map(([k, l]) => `<option value="${k}"${ui.gran === k ? ' selected' : ''}>${l}</option>`).join('')}</select><label class="hint" for="ci-cfrom">Comparar con</label><input type="date" id="ci-cfrom" data-ciset="cFrom" value="${esc(ui.cFrom)}"><input type="date" id="ci-cto" data-ciset="cTo" value="${esc(ui.cTo)}" aria-label="Fin del periodo de comparación"></div>`;
  if (p.vacio) return ctl + `<p class="empty-state">${esc(p.nota)}</p><p class="hint">Search Console y GA4 no están conectados: la conexión directa necesita una cuenta de servicio o un backend, que esta app estática no tiene (ver documentación). Mientras tanto se importan los informes exportados en CSV.</p>`;
  const o = p.oportunidades, q = a => a.slice(0, 8).map(x => `${esc(x.query)} (${x.impresiones} imp., ${x.clics} clics${x.position != null ? ', pos. ' + x.position : ''})`);
  const ser = Object.entries(p.serie).sort().map(([k, s]) => `<tr><td data-label="Periodo">${esc(k)}</td><td data-label="Clics">${s.clicks}</td><td data-label="Impresiones">${s.impressions}</td><td data-label="Sesiones">${s.sessions || '—'}</td></tr>`).join('');
  return ctl + `<p><b>${p.clicks}</b> clics · <b>${p.impresiones}</b> impresiones · CTR <b>${p.ctr == null ? SD : p.ctr + '%'}</b> · posición <b>${p.posicion == null ? SD : p.posicion}</b> · sesiones <b>${p.sesiones == null ? SD : p.sesiones}</b></p>${p.comparacion ? `<p class="hint">Periodo de comparación: ${p.comparacion.clicks} clics (${p.comparacion.deltaClicks >= 0 ? '+' : ''}${p.comparacion.deltaClicks}) y ${p.comparacion.impresiones} impresiones (${p.comparacion.deltaImpresiones >= 0 ? '+' : ''}${p.comparacion.deltaImpresiones}).</p>` : ''}
  <div class="table-wrap"><table class="tbl"><thead><tr><th>Periodo</th><th>Clics</th><th>Impresiones</th><th>Sesiones</th></tr></thead><tbody>${ser}</tbody></table></div>
  <h3>Oportunidades</h3><h4>Muchas impresiones y pocos clics</h4>${list(q(o.muchasImpresionesPocosClics))}<h4>Cerca de la primera página (posición 4 a 10)</h4>${list(q(o.cercaDePrimeraPagina))}<h4>En segunda página (posición 11 a 20, con 50+ impresiones)</h4>${list(q(o.enSegundaPagina || []))}<h4>Consultas que no aparecen en el contenido</h4>${list(q(o.fueraDelContenido))}<h4>Sin buen posicionamiento (posición mayor a 20)</h4>${list(q(o.sinBuenPosicionamiento))}
  <h3>Consultas que traen tráfico</h3>${list(q(p.consultas))}<h3>Canibalización</h3>${list(CI.cannibal(rec.perf).slice(0, 8).map(x => `${esc(x.query)}: ${esc(x.paginas.join(' · '))}`))}`;
}
const PASOS = [['datos', '1. Datos'], ['subs', '2. Subcategorías'], ['textos', '3. Textos'], ['revisar', '4. Revisar y exportar']];
function guiada(c, rec, an) {
  const hecho = { datos: rec.perf.length > 0, subs: rec.arch.length > 0, textos: Object.keys(rec.deliverables).length > 0, revisar: !!rec.audit };
  const pasos = `<div class="chips" role="tablist" aria-label="Pasos">${PASOS.map(([k, l]) => `<button type="button" role="tab" class="chip" data-cistep="${k}" aria-selected="${ui.paso === k}" aria-pressed="${ui.paso === k}">${hecho[k] ? '✓ ' : ''}${l}</button>`).join('')}</div>`;
  const cuerpo = {
    datos: () => `<p class="hint">Paso 1. Aquí ves los datos de Search Console de esta categoría; el archivo se carga en el editor de la categoría. De ahí salen las palabras clave, las oportunidades y los enlaces internos. Sin datos, los textos usan solo el catálogo.</p>${tabRendimiento(c, rec)}`,
    subs: () => `<p class="hint">Paso 2. Escribe las subcategorías con su URL. Si no tiene, sáltate este paso.</p>${tabArquitectura(c, rec, an)}`,
    textos: () => `<p class="hint">Paso 3. Genera los cinco textos de una vez; después edita, aprueba o regenera cada uno.</p><div class="actions"><button type="button" class="btn btn--primary" data-ci="run">${Object.keys(rec.deliverables).length ? 'Volver a generar todos los textos' : 'Generar todos los textos'}</button></div>${tabContenidos(c, rec)}`,
    revisar: () => `<p class="hint">Paso 4. Revisa lo que falta y exporta lo aprobado.</p><div class="actions"><button type="button" class="btn btn--quiet" data-ci="exp-del">Exportar aprobados (CSV)</button></div>${tabAuditoria(c, rec)}`
  }[ui.paso]();
  return `${pasos}<div class="ci-body" id="ci-body">${cuerpo}</div>`;
}
function workspace(c) {
  const rec = CI.get(st, c.id), an = analysis(c);
  const toggle = `<div class="actions"><button type="button" class="btn btn--quiet" data-ci="vista">${ui.vista === 'guiada' ? 'Vista avanzada (todas las pestañas)' : 'Volver al recorrido guiado'}</button></div>`;
  if (ui.vista === 'guiada') return `<div class="ld-head"><div><b>${esc(c.padre ? c.padre + ' › ' : '')}${esc(c.nombre)}</b></div><button type="button" class="btn btn--quiet" data-ci="back">← Todas las categorías</button></div>${guiada(c, rec, an)}${toggle}`;
  const tabs = `<div class="chips" role="tablist" aria-label="Secciones de la categoría">${TABS.map(([k, l]) => `<button type="button" role="tab" class="chip" data-citab="${k}" aria-selected="${ui.tab === k}" aria-pressed="${ui.tab === k}">${l}</button>`).join('')}</div>`;
  const body = { resumen: tabResumen, analisis: tabAnalisis, productos: tabProductos, arquitectura: tabArquitectura, seo: tabSeo, contenidos: tabContenidos, auditoria: tabAuditoria, rendimiento: tabRendimiento }[ui.tab](c, rec, an);
  return `<div class="ld-head"><div><b>${esc(c.padre ? c.padre + ' › ' : '')}${esc(c.nombre)}</b></div><button type="button" class="btn btn--quiet" data-ci="back">← Todas las categorías</button></div>${tabs}<div class="ci-body" id="ci-body">${body}</div>${toggle}`;
}
/* Refleja el campo «Subcategorías» del editor en cada categoría. */
function syncAll() {
  const parse = root.FichasCategorias && root.FichasCategorias.parseSubs; if (!parse) return;
  let ch = false; cats().forEach(c => { if (typeof c.subs === 'string') ch = CI.syncSubs(CI.get(st, c.id), c, parse(c.subs)) || ch; if (typeof c.kws === 'string') ch = CI.syncKws(CI.get(st, c.id), c, c.kws.split(/\r?\n/)) || ch; });
  if (ch) save();
}
function render() {
  if (!host) return;
  syncAll();
  const c = ui.sel && catOf(ui.sel);
  if (c && ui.scope !== 'cat' && !CI.get(st, c.id).arch.some(s => s.id === ui.scope && s.estado !== 'rechazada')) ui.scope = 'cat';
  if (ui.sel && !c) ui.sel = '';
  host.innerHTML = `<h3 id="h-ci" style="margin:18px 0 4px">Category Intelligence</h3><p class="sub" style="margin:0 0 10px">Analiza el catálogo de una categoría, diseña sus subcategorías, define la estrategia SEO, genera cada contenido por separado, audítalo y da seguimiento a su rendimiento. No inventa datos: lo que no se consultó dice «${SD}».</p>${c ? workspace(c) : home()}`;
}

/* ---------- Acciones ---------- */
function runAll(c) {
  const rec = CI.get(st, c.id), an = analysis(c);
  CI.mergeKeywords(rec, CI.candidateKeywords(c, an, rec.arch));
  const an2 = analysis(c); CI.generateAll(c, rec, an2, tienda(), { hermanas: cats() });
  audit(c);
}
function audit(c) {
  const rec = CI.get(st, c.id), an = analysis(c), ar = { subs: rec.arch, sinAsignar: [], sinProductos: [], redundantes: [], compiten: [], nuevas: [], consolidar: [] };
  const otherMeta = cats().filter(o => o.id !== c.id).map(o => { const cur = CI.current(CI.get(st, o.id), 'cat', 'metaTitle'); return cur ? cur.value : ''; }).filter(Boolean);
  rec.audit = CI.audit(c, rec, an, { arch: ar, otherMeta, otherTexts: otherTexts(c.id) });
}
const edited = (kind) => { const t = $(`[data-cied="${kind}"]`); if (!t) return null; if (kind !== 'faq') return t.value; return t.value.split(/\n\s*\n/).map(b => b.trim().split('\n')).filter(b => b[0]).map(b => ({ q: b[0].trim(), a: b.slice(1).join(' ').trim(), fuente: 'editado a mano', estado: 'pendiente' })); };
function onClick(e) {
  const t = e.target.closest('[data-ci],[data-citab],[data-ciopen],[data-cistep]'); if (!t || !host.contains(t)) return;
  if (t.dataset.ciopen) { ui.sel = t.dataset.ciopen; ui.tab = 'resumen'; ui.paso = 'datos'; ui.scope = 'cat'; return render(); }
  if (t.dataset.cistep) { ui.paso = t.dataset.cistep; return render(); }
  if (t.dataset.citab) { ui.tab = t.dataset.citab; return render(); }
  const a = t.dataset.ci, c = ui.sel && catOf(ui.sel), rec = c && CI.get(st, c.id);
  if (a === 'vista') { ui.vista = ui.vista === 'guiada' ? 'avanzada' : 'guiada'; return render(); }
  if (a === 'back') { ui.sel = ''; return render(); }
  if (a === 'backup') return dl('category-intelligence-respaldo.json', JSON.stringify({ schema: 'fichas.ci.backup.v1', ci: { ...st, cats: Object.fromEntries(Object.entries(st.cats).map(([id, r]) => [id, { ...r, perf: [] }])) }, sinRendimiento: true, catalogoCsv: csv }, null, 1), 'application/json');
  if (!c) return;
  if (a === 'run') { runAll(c); save(); note('Análisis, arquitectura, palabras, contenidos y auditoría listos. Revisa cada entregable antes de aprobarlo.'); return render(); }
  if (a === 'audit') { audit(c); save(); return render(); }
  if (a === 'edit-cat') { if (host.__api.openCategory) host.__api.openCategory(c.id); return; }
  if (a === 'kws') { CI.mergeKeywords(rec, CI.candidateKeywords(c, analysis(c), rec.arch)); save(); return render(); }
  if (a === 'gen') { CI.generate(c, rec, analysis(c), t.dataset.k, ui.scope, tienda(), { hermanas: cats() }); save(); return render(); }
  if (a === 'savev') { const v = edited(t.dataset.k); if (v == null || (Array.isArray(v) && !v.length)) return note('No hay nada que guardar.', 'warn'); CI.saveVersion(rec, ui.scope, t.dataset.k, v, { origen: 'editado a mano' }); save(); note('Versión guardada. Queda pendiente hasta que la apruebes.'); return render(); }
  if (a === 'approve') { const cur = CI.current(rec, ui.scope, t.dataset.k); if (cur) CI.approve(rec, ui.scope, t.dataset.k, cur.id); save(); return render(); }
  if (a === 'copy') { const cur = CI.current(rec, ui.scope, t.dataset.k); if (!cur) return; const txt = t.dataset.k === 'faq' ? CI.faqHtml(cur.value, c.nombre) : cur.value; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => note('Copiado.'), () => note('No se pudo copiar. Selecciona el texto y cópialo.', 'warn')); return; }
  if (a === 'ver' || a === 'restaurar') { const d = rec.deliverables[(ui.scope || 'cat') + ':' + t.dataset.k], v = d.versions.find(x => x.id === +t.dataset.v), cur = CI.current(rec, ui.scope, t.dataset.k);
    if (a === 'restaurar') { CI.saveVersion(rec, ui.scope, t.dataset.k, v.value, { origen: 'restaurada de v' + v.id }); save(); return render(); }
    const df = CI.diff(v.value, cur.value), box = $('#ci-diff-' + t.dataset.k); box.textContent = df.igual ? 'Es igual a la actual.' : `Frente a v${v.id}, la actual agrega: ${df.agregadas.slice(0, 25).join(' ') || '—'} · y quita: ${df.quitadas.slice(0, 25).join(' ') || '—'}`; return; }
  const A = CI.analyze(c, rec, ctxFor(c));
  if (a === 'exp-json') return dl(CI.slug(c.nombre + '-' + (c.padre || '')) + '-ci.json', JSON.stringify(CI.exportCat(c, rec, A, { incluirPendientes: true }), null, 1), 'application/json');
  if (a === 'exp-all') return dl('category-intelligence-todas.json', JSON.stringify(cats().map(x => CI.exportCat(x, CI.get(st, x.id), analysis(x), { incluirPendientes: true })), null, 1), 'application/json');
  if (a === 'exp-prod') return dl('productos-y-marcas.csv', CI.csvProducts(c, A), 'text/csv;charset=utf-8');
  if (a === 'exp-arch') return dl('arquitectura.csv', CI.csvArch(rec), 'text/csv;charset=utf-8');
  if (a === 'exp-kws') return dl('palabras-clave.csv', CI.csvKeywords(rec), 'text/csv;charset=utf-8');
  if (a === 'exp-del') return dl('entregables-aprobados.csv', CI.csvDeliverables(rec, { nombre: c.nombre }), 'text/csv;charset=utf-8');
  if (a === 'exp-del-all') return dl('entregables-con-pendientes.csv', CI.csvDeliverables(rec, { incluirPendientes: true, nombre: c.nombre }), 'text/csv;charset=utf-8');
  if (a === 'exp-audit') return dl('auditoria.json', JSON.stringify(rec.audit, null, 1), 'application/json');
}
/* Una fila por consulta: suma clics e impresiones de todas las fechas y páginas, y pondera la posición por impresiones. */
function aggregate(rows) { const m = new Map(); rows.filter(r => r.query).forEach(r => { const q = m.get(r.query) || { query: r.query, clicks: 0, impressions: 0, pw: 0, w: 0, hasPos: false }; q.clicks += r.clicks || 0; q.impressions += r.impressions || 0; if (r.position != null) { q.pw += r.position * (r.impressions || 1); q.w += r.impressions || 1; } m.set(r.query, q); }); return [...m.values()].map(q => ({ query: q.query, clicks: q.clicks, impressions: q.impressions, ctr: q.impressions ? Math.round(q.clicks / q.impressions * 10000) / 100 : null, position: q.w ? Math.round(q.pw / q.w * 10) / 10 : null })); }
/* Importa por pasos para que la página no se congele con archivos grandes (meses de consultas). */
const tick = () => new Promise(r => setTimeout(r, 0));
async function importGsc(c, rec, file, asKeywords, replace) {
  const msg = m => { const b = $('#ci-body'); if (b) b.insertAdjacentHTML('afterbegin', `<p class="hint" id="ci-busy" role="status">${esc(m)}</p>`); };
  msg(`Leyendo ${file.name}…`); await tick();
  const text = await readText(file), r = CI.importPerf(text); const busy = $('#ci-busy'); if (busy) busy.remove();
  if (r.error) return note(r.error, 'warn');
  const k = CI.compactPerf(r.rows.map(x => ({ ...x, catId: c.id })));
  rec.perf = replace ? k.rows : [...rec.perf, ...k.rows]; if (replace) rec.kws = rec.kws.filter(x => !/Search Console/.test(x.fuente || '')); const keepMax = 40000; if (rec.perf.length > keepMax * 2) rec.perf = CI.compactPerf(rec.perf, keepMax).rows;
  if (asKeywords || r.rows.some(x => x.query)) {
    const an = analysis(c), ctx = { marcas: an.marcas, principios: an.principios, nombre: c.nombre };
    const top = aggregate(r.rows).sort((a, b) => b.impressions - a.impressions).slice(0, 500);
    CI.mergeKeywords(rec, top.map(q => ({ term: q.query, fuente: 'Search Console (CSV importado)', volumen: null, impresiones: q.impressions, clics: q.clicks, ctr: q.ctr, posicion: q.position, tendencia: null, fecha: ts().slice(0, 10), intencion: CI.classifyIntent(q.query, ctx), categoria: c.nombre, confianza: 'alta' })));
  }
  perfDirty = true; save(); if (host.__api.refreshEditor) host.__api.refreshEditor();
  note(`Importadas ${r.rows.length} filas${k.recortadas ? `; se conservaron las ${k.rows.length - 0} más relevantes y el resto se sumó por fecha` : ''}${asKeywords ? '. Se agregaron las 500 consultas con más impresiones como palabras clave.' : '.'}`);
  render();
}
function onChange(e) {
  const t = e.target, c = ui.sel && catOf(ui.sel), rec = c && CI.get(st, c.id);
  const file = t.files && t.files[0];
  if (t.id === 'ci-restore' && file) return readText(file).then(x => { try { const j = JSON.parse(x); if (j.schema !== 'fichas.ci.backup.v1') throw new Error('x'); const previo = st; st = CI.normalize(j.ci); Object.entries(st.cats).forEach(([id, r]) => { if (!r.perf.length && previo.cats[id] && previo.cats[id].perf.length) r.perf = previo.cats[id].perf; }); csv = Array.isArray(j.catalogoCsv) ? j.catalogoCsv : []; save(); wr(KEYCAT, csv); note('Respaldo restaurado. Los datos de Search Console no van en el respaldo: se conservan los que ya estaban en este navegador; si es otro navegador, vuelve a cargar los archivos.'); render(); } catch (err) { note('Ese archivo no es un respaldo de Category Intelligence.', 'warn'); } });
  if (!c) return;
  if (t.dataset.ciassign) { CI.assign(rec, t.dataset.ciassign, t.checked); save(); render(); return; }
  const k = t.dataset.ciset; if (!k) return;
  if (k === 'pub') { rec.publish = { estado: t.value, fecha: ts().slice(0, 10) }; save(); }
  else if (k === 'kw-main') { rec.brief.principal = t.value.trim(); save(); }
  else if (k === 'kw-sec') { rec.brief.secundarias = t.value.split('\n').map(x => x.trim()).filter(Boolean); save(); }
  else if (k === 'scope') { ui.scope = t.value; render(); }
  else { ui[k] = t.value; render(); }
}
function init(api) {
  host = document.getElementById('ci-root'); if (!host) return;
  host.__api = api; st = CI.normalize(rd(KEY, null)); csv = rd(KEYCAT, []) || [];
  const demoIds = st.extraCats.filter(x => x.demo).map(x => x.id); if (demoIds.length) { st.extraCats = st.extraCats.filter(x => !x.demo); demoIds.forEach(id => delete st.cats[id]); st.ref = []; save(); }
  Object.values(st.cats).forEach(r => { r.arch = (r.arch || []).filter(x => x.manual || x.estado !== 'propuesta'); });
  const pm = rd(KEYPERF, {}) || {}; Object.entries(pm).forEach(([id, v]) => { if (st.cats[id]) { st.cats[id].perf = unpackPerf(v, id); if (st.cats[id].perf.length) perfState[id] = { ok: true, medio: 'este navegador (localStorage)' }; } });
  if (hasIdb()) {
    perfLoaded = false;
    Store.readAll().then(all => { Object.entries(all).forEach(([id, v]) => { const r = st.cats[id]; if (r && !r.perf.length) { r.perf = unpackPerf(v, id); if (r.perf.length) perfState[id] = { ok: true, medio: 'este navegador (IndexedDB)' }; } }); perfLoaded = true; if (Object.keys(pm).length) { perfDirty = true; save(); } render(); refreshEditor(); }).catch(() => { perfLoaded = true; });
  }
  host.addEventListener('click', onClick); host.addEventListener('change', onChange);
  render();
}
/* Desde el editor de categorías: importa el CSV de Search Console directamente a esa categoría. */
/* Abre una categoría en el paso de textos (desde el editor de categorías). */
function openCat(id) { if (!host || !catOf(id)) return false; ui.sel = id; ui.vista = 'guiada'; ui.paso = 'textos'; ui.scope = 'cat'; render(); if (host.scrollIntoView) host.scrollIntoView({ behavior: 'smooth', block: 'start' }); return true; }
/* Resumen para el editor: cuántos textos hay, cuántos aprobados y la puntuación. */
function statusOf(id) {
  const rec = st.cats[id]; if (!rec) return { generados: 0, aprobados: 0, total: CI.DELIV.length, score: null, datos: 0 };
  const cur = CI.DELIV.map(k => CI.current(rec, 'cat', k));
  return { generados: cur.filter(Boolean).length, aprobados: cur.filter(x => x && x.estado === 'aprobada').length, total: CI.DELIV.length, score: rec.audit ? rec.audit.score : null, datos: (rec.perf || []).length };
}
/* Un archivo nuevo reemplaza al anterior de la categoría (si no, los periodos que se traslapan duplicarían clics e impresiones). */
async function importFor(cat, file) { if (!host || !cat || !file) return; return importGsc(cat, CI.get(st, cat.id), file, true, true); }
/* Catálogo de la tienda (CSV): se carga desde la sección Categorías. */
function importCatalogFile(file) { if (!host || !file) return; return readText(file).then(x => { const r = CI.importCatalog(x); if (r.error) return note(r.error, 'warn'); csv = r.rows; if (!wr(KEYCAT, csv)) note('El catálogo es muy grande para guardarlo en el navegador; se usará mientras la página siga abierta.', 'warn'); note(`Catálogo importado: ${csv.length} productos.`); render(); }); }
/* Qué hay cargado de una categoría (para el editor). */
function dataSummary(id) { const c = catOf(id), rec = st.cats[id]; if (!c || !rec) return null; const s = CI.perfSummary(rec), b = CI.buildBrief(c, rec, analysis(c)); return { ...s, conMatch: b.delTema.length, propias: rec.kws.filter(k => k.fuente === CI.FUENTE_PROPIA).length, subcategorias: rec.arch.length, guardado: rec.perf.length ? (perfState[id] || { ok: false, medio: '' }) : null }; }
/* Páginas del archivo de Search Console que no se pudieron emparejar con un producto, para asignarlas a mano. */
function pagesInfo(id) {
  const c = catOf(id), rec = st.cats[id]; if (!c || !rec || !rec.perf.length) return null;
  const an = analysis(c), ps = (an && an.products) || [];
  const enl = CI.internalLinks(c, rec, ps, cats(), { maxProd: 99, maxCat: 99 });
  const productos = [...new Set(ps.map(p => p.nombre).filter(Boolean))].sort(), otras = cats().filter(o => o.id !== id && o.nombre).map(o => o.nombre).sort();
  return { paginas: enl.paginas.slice(0, 25), total: enl.paginas.length, productos, categorias: otras };
}
function assignPage(id, url, valor) { const rec = st.cats[id]; if (!rec || !CI.setPageLink(rec, url, valor)) return false; save(); render(); refreshEditor(); return true; }
function similares(id) { const c = catOf(id), rec = st.cats[id]; return c && rec ? CI.similares(c, rec, otherTexts(id)) : []; }
root.FichasCIUI = { similares, pagesInfo, assignPage, init, render, importFor, importCatalogFile, dataSummary, open: openCat, status: statusOf, _state: () => st };
})(typeof self !== 'undefined' ? self : this);
