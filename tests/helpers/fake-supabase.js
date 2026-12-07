'use strict';
/* Supabase simulado en memoria: auth por contraseña, REST con filtros gt./in., upsert, PATCH, updated_at del servidor y versiones. */
function fakeSupabase(o) {
  o = o || {};
  const tables = { productos: new Map(), eventos: new Map(), datos: new Map(), conocimiento: new Map(), secretos: new Map(), versiones: [] };
  const pk = { productos: ['id'], eventos: ['id'], datos: ['key'], secretos: ['nombre'], conocimiento: ['store', 'id'] };
  let tick = 0; const stamp = () => new Date(Date.UTC(2026, 0, 1) + (++tick) * 1000).toISOString().replace('Z', '+00:00');
  const calls = []; let tokens = 0, rejectOnce = 0;
  const keyOf = (t, r) => pk[t].map(k => r[k]).join('\u0001');
  const json = (status, body) => ({ ok: status < 400, status, text: async () => body === undefined ? '' : JSON.stringify(body) });
  const fetch = async (url, init) => {
    init = init || {}; const u = new URL(url); const path = u.pathname; calls.push({ method: init.method || 'GET', path, search: u.search });
    if (o.offline) throw new TypeError('network');
    if (path === '/auth/v1/token') {
      const b = JSON.parse(init.body); const g = u.searchParams.get('grant_type');
      if (g === 'password') { if (b.password !== (o.password || 'secreto')) return json(400, { error: 'invalid_grant' }); }
      else if (!String(b.refresh_token).startsWith('r')) return json(400, {});
      tokens++; return json(200, { access_token: 'a' + tokens, refresh_token: 'r' + tokens, expires_in: o.expiresIn || 3600, user: { id: 'u1', email: b.email || 'yo@x.mx' } });
    }
    const auth = (init.headers || {}).Authorization;
    if (!auth || !auth.startsWith('Bearer a')) return json(401, { message: 'JWT' });
    if (rejectOnce > 0) { rejectOnce--; return json(401, { message: 'JWT expired' }); }
    const m = path.match(/^\/rest\/v1\/(\w+)$/); if (!m || !tables[m[1]]) return json(404, { code: 'PGRST205' });
    const t = m[1]; const method = init.method || 'GET';
    if (method === 'GET') {
      let rows = t === 'versiones' ? tables.versiones.slice() : [...tables[t].values()];
      for (const [k, v] of u.searchParams) { const mm = /^gt\.(.*)$/.exec(v); if (mm && !['select', 'order', 'limit', 'offset'].includes(k)) rows = rows.filter(r => String(r[k]) > mm[1]); }
      const ord = u.searchParams.get('order'); if (ord) { const [c] = ord.split('.'); rows.sort((a, b) => String(a[c]).localeCompare(String(b[c]))); }
      const off = Number(u.searchParams.get('offset') || 0), lim = Number(u.searchParams.get('limit') || 1000);
      return json(200, rows.slice(off, off + lim));
    }
    if (method === 'POST') {
      const rows = JSON.parse(init.body); const ignore = /ignore-duplicates/.test(init.headers.Prefer || '');
      for (const r of rows) {
        const k = keyOf(t, r); const cur = tables[t].get(k);
        if (cur && ignore) continue;
        if (cur && t === 'productos' && JSON.stringify(cur.data) !== JSON.stringify(r.data)) tables.versiones.push({ tabla: t, clave: k, data: cur.data });
        const row = { ...cur, ...r }; if (t === 'eventos') row.created_at = cur ? cur.created_at : stamp(); else row.updated_at = stamp();
        tables[t].set(k, row);
      }
      return json(201);
    }
    if (method === 'PATCH') {
      const body = JSON.parse(init.body); const f = u.searchParams.get('id'); const ids = f.replace(/^in\.\(|\)$/g, '').split(',').map(x => x.replace(/^"|"$/g, ''));
      ids.forEach(id => { const cur = tables[t].get(id); if (cur) tables[t].set(id, { ...cur, ...body, updated_at: stamp() }); });
      return json(204);
    }
    if (method === 'DELETE') {
      for (const [k, v] of u.searchParams) { const mm = /^eq\.(.*)$/.exec(v); if (mm) [...tables[t].entries()].forEach(([key, row]) => { if (String(row[k]) === mm[1]) tables[t].delete(key); }); }
      return json(204);
    }
    return json(405);
  };
  return { fetch, tables, calls, rejectNext: n => { rejectOnce = n; }, set offline(v) { o.offline = v; } };
}
module.exports = { fakeSupabase };
